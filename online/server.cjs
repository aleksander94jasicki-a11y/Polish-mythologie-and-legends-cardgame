'use strict';

const {createServer} = require('node:http');
const {randomBytes, createHash, timingSafeEqual} = require('node:crypto');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');

const root = join(__dirname,'..');
const read = name => readFileSync(join(root,name),'utf8');
const engine = read('index.html').split('<script>')[1].split('const el=id=>')[0];
const data = ['browser/karten.js','browser/starter-v0.4.js','browser/rezepte-v0.6.js'].map(read).join('\n');
const rules = runInNewContext(data + engine + '\n({start, moves, turn, lead, label, votes, locationAt, figureVotes, isSilenced, decks:[...podaniaStarter.decks,...podaniaNewRecipes.filter(deck=>deck.requiredRules)], cards:podaniaCards, matchRulesVersion})');
const deckById = new Map(rules.decks.map(deck => [deck.id,deck]));
const token = () => randomBytes(24).toString('base64url');
const digest = value => createHash('sha256').update(value).digest();
const tokenPattern = /^[A-Za-z0-9_-]{32}$/;
const maxRooms = 256;
const roomTTL = 6 * 60 * 60 * 1000;
const names = {seat:p=>'Spieler '+(p+1),side:p=>'Spieler '+(p+1)};
const mime = {'html':'text/html; charset=utf-8','js':'application/javascript; charset=utf-8','css':'text/css; charset=utf-8','webp':'image/webp'};
const files = new Set(['online/index.html','online/duel.js','online/duel.css','browser/karten.js',
  'browser/karten-en.js','browser/sprache.js', ...rules.cards.flatMap(card=>[card.art,card.sagaArt]).filter(Boolean)]);

function status(res, code, message) {
  return json(res,code,{error:message});
}
function json(res, code, data) {
  res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(data));
}
async function bodyOf(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 2048) throw Error('invalid_request');
    chunks.push(chunk);
  }
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Error('invalid_request'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error('invalid_request');
  return body;
}
function matches(value, candidate) {
  return typeof value === 'string' && tokenPattern.test(value) &&
    candidate && timingSafeEqual(digest(value),candidate);
}
function playerFor(req,room) {
  const value = /^Bearer (.+)$/.exec(req.headers.authorization || '')?.[1];
  return room.sessions.findIndex(hash => matches(value,hash));
}

function publicState(room, player) {
  const s = room.match;
  const lobby = {player,seq:room.seq,rulesVersion:room.rulesVersion ?? 1,decks:room.decks.map(id=>deckById.get(id).title)};
  if (!s) return {...lobby,waiting:true};
  return {...lobby,waiting:false, round:s.round, active:s.p, finished:s.done,
    scores:s.score, winner:s.done ? rules.lead(s.score) : null,
    pendingRound:Boolean(s.pendingRound),suppressed:Boolean(s.suppressed),pendingFlower:Boolean(s.pendingFlower),
    hand:s.hands[player], handMarks:s.marked?.[player] ?? {}, opponentHandSize:s.hands[1-player].length,
    locations:s.siteIds.map((id,l) => {
      const where = rules.locationAt(s,l);
      return {id, legend:where.saga, exitBlocked:where.locked, entryBlocked:where.closed,
        votes:rules.votes(s,l),
        figures:s.units.filter(unit=>unit.l===l).map(unit=>({
          id:unit.c,owner:unit.p,hidden:unit.hide,silenced:rules.isSilenced(s,unit),
          mirrored:unit.mirror,anchored:Boolean(unit.anchored),ward:Boolean(unit.ward),
          votes:rules.figureVotes(s,l,unit).points
        }))};
    }),
    actions:!s.done && s.p===player ? rules.moves(s).map((move,index)=>({
      index, card:move.c, location:s.siteIds[move.l] || null, text:rules.label(s,move,names.seat,true)
    })) : [],
    history:s.log
  };
}

function createDuelServer() {
  const rooms = new Map();
  const lastCreate = new Map();
  return createServer({requestTimeout:10000,headersTimeout:6500},async (req,res)=>{
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Content-Security-Policy',"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
    try {
      const pathname = new URL(req.url,'http://localhost').pathname;
      if (pathname === '/api/rooms' && req.method === 'POST') {
        const body = await bodyOf(req);
        const rulesVersion = Number.isInteger(body.rulesVersion) && body.rulesVersion >= 2 && body.rulesVersion <= rules.matchRulesVersion ? body.rulesVersion : 1;
        if (!deckById.has(body.deck) || (deckById.get(body.deck).requiredRules ?? 1)>rulesVersion) return status(res,400,'invalid_deck');
        const now = Date.now();
        for (const [id,room] of rooms) if (room.expires <= now) rooms.delete(id);
        for (const [ip,window] of lastCreate) if (window.until <= now) lastCreate.delete(ip);
        const ip = req.socket.remoteAddress;
        const window = lastCreate.get(ip) || {count:0,until:now + 60000};
        if (rooms.size >= maxRooms || window.count >= 8) return status(res,429,'try_later');
        window.count++;
        lastCreate.set(ip,window);
        const id = token(), invite = token(), session = token();
        const room = {seq:0,rulesVersion,expires:now+roomTTL,invite:digest(invite),sessions:[digest(session)],decks:[body.deck],match:null};
        rooms.set(id,room);
        return json(res,201,{id,invite,session,state:publicState(room,0)});
      }
      const route = /^\/api\/rooms\/([A-Za-z0-9_-]{32})\/(join|state|move)$/.exec(pathname);
      if (route) {
        const [,id,operation] = route;
        const room = rooms.get(id);
        if (!room || room.expires <= Date.now()) return status(res,404,'room_unavailable');
        if (operation === 'join' && req.method === 'POST') {
          const body = await bodyOf(req);
          if (!matches(body.invite,room.invite)) return status(res,404,'room_unavailable');
          if (!deckById.has(body.deck) || (deckById.get(body.deck).requiredRules ?? 1)>room.rulesVersion) return status(res,400,'invalid_deck');
          const session = token();
          room.invite = null;
          room.sessions.push(digest(session));
          room.decks.push(body.deck);
          room.match = rules.start(2,randomBytes(4).readUInt32BE(),undefined,0,room.decks.map(id=>deckById.get(id)));
          room.match.rulesVersion = room.rulesVersion;
          room.seq++;
          return json(res,200,{id,session,state:publicState(room,1)});
        }
        const player = playerFor(req,room);
        if (player < 0) return status(res,404,'room_unavailable');
        if (operation === 'state' && req.method === 'GET') return json(res,200,publicState(room,player));
        if (operation === 'move' && req.method === 'POST') {
          const body = await bodyOf(req);
          if (body.seq !== room.seq) return status(res,409,'stale_turn');
          const match = room.match;
          if (!match || match.done || match.p !== player) return status(res,409,'not_your_turn');
          const action = Number.isSafeInteger(body.action) && body.action >= 0 ? rules.moves(match)[body.action] : null;
          if (!action) return status(res,400,'invalid_action');
          rules.turn(match,action,names);
          room.seq++;
          return json(res,200,publicState(room,player));
        }
        return status(res,405,'invalid_method');
      }
      if (pathname==='/' && req.method==='GET') {
        res.writeHead(302,{Location:'/online/'});
        return res.end();
      }
      const file = pathname === '/online/' ? 'online/index.html' : pathname.slice(1);
      if ((req.method === 'GET' || req.method === 'HEAD') && files.has(file)) {
        const content = readFileSync(join(root,file));
        res.writeHead(200,{'Content-Type':mime[file.split('.').at(-1)],'Cache-Control':'no-store'});
        return res.end(req.method === 'HEAD' ? undefined : content);
      }
      return status(res,404,'not_found');
    } catch (error) {
      return status(res,error.message === 'invalid_request' ? 400 : 500,
        error.message === 'invalid_request' ? 'invalid_request' : 'server_error');
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PODANIA_PORT || 8787);
  const host = process.env.PODANIA_HOST || '127.0.0.1';
  createDuelServer().listen(port,host,()=>console.log('Podania online: http://' + host + ':' + port + '/online/'));
}
module.exports = {createDuelServer};
