const rules={start,moves,turn,lead,label,votes,locationAt,figureVotes,isSilenced,cards:podaniaCards,decks:[...podaniaStarter.decks,...podaniaNewRecipes.filter(deck=>deck.requiredRules)],matchRulesVersion};
const deckById = new Map(rules.decks.map(deck=>[deck.id,deck]));
const allowedOrigin = 'https://aleksander94jasicki-a11y.github.io';
const opaque = /^[A-Za-z0-9_-]{32}$/;
const ttl = 6 * 60 * 60 * 1000;
const names = {seat:p=>'Spieler '+(p+1),side:p=>'Spieler '+(p+1)};

function token() {
  const bytes=crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_');
}
async function digest(value) {
  const result=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(result),x=>x.toString(16).padStart(2,'0')).join('');
}
async function matches(value, expected) {
  if (!expected || typeof value!=='string' || !opaque.test(value)) return false;
  const actual=await digest(value);
  let difference=0;
  for (let i=0;i<actual.length;i++) difference |= actual.charCodeAt(i)^expected.charCodeAt(i);
  return difference===0;
}

async function bodyOf(request) {
  const reader=request.body?.getReader();
  if (!reader) throw Error('invalid_request');
  const chunks=[];
  let length=0;
  for (;;) {
    const part=await reader.read();
    if (part.done) break;
    length+=part.value.length;
    if (length>2048) {
      await reader.cancel();
      throw Error('invalid_request');
    }
    chunks.push(part.value);
  }
  const bytes=new Uint8Array(length);
  let offset=0;
  for (const chunk of chunks) {bytes.set(chunk,offset);offset+=chunk.length;}
  let data;
  try {data=JSON.parse(new TextDecoder().decode(bytes));} catch {throw Error('invalid_request');}
  if (!data || typeof data!=='object' || Array.isArray(data)) throw Error('invalid_request');
  return data;
}

async function service(request,env) {
  const origin=request.headers.get('origin');
  const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer',
    'Content-Type':'application/json; charset=utf-8','Vary':'Origin','X-Content-Type-Options':'nosniff'};
  const respond=(code,data)=>new Response(JSON.stringify(data),{status:code,headers});
  const error=(code,key)=>respond(code,{error:key});
  if (origin) {
    if (origin!==allowedOrigin) return error(403,'invalid_origin');
    headers['Access-Control-Allow-Origin']=origin;
    headers['Access-Control-Allow-Methods']='GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers']='X-Podania-Session, Content-Type';
  }
  if (request.method==='OPTIONS') return new Response(null,{status:204,headers});

  try {
    const path=new URL(request.url).pathname;
    const DB=env.DB;
    if (path==='/health' && request.method==='GET') {
      await DB.prepare('SELECT seq FROM rooms LIMIT 1').first();
      return respond(200,{ready:true});
    }
    if (path==='/api/rooms' && request.method==='POST') {
      if (origin!==allowedOrigin) return error(403,'invalid_origin');
      const data=await bodyOf(request);
      const rulesVersion= Number.isInteger(data.rulesVersion) && data.rulesVersion >= 2 && data.rulesVersion <= rules.matchRulesVersion ? data.rulesVersion : 1;
      if (!deckById.has(data.deck) || (deckById.get(data.deck).requiredRules ?? 1)>rulesVersion) return error(400,'invalid_deck');
      const now=Date.now(),bucket=Math.floor(now/60000);
      const ip=await digest(request.headers.get('CF-Connecting-IP') || 'unknown');
      const rate=await DB.prepare('INSERT INTO room_rate (source,bucket,uses) VALUES (?,?,1) ON CONFLICT(source,bucket) DO UPDATE SET uses=uses+1 WHERE uses<8')
        .bind(ip,bucket).run();
      if (!rate.meta.changes) return error(429,'try_later');
      await DB.batch([DB.prepare('DELETE FROM room_rate WHERE bucket<?').bind(bucket-1),
        DB.prepare('DELETE FROM rooms WHERE expires<=?').bind(now)]);
      const id=token(),invite=token(),session=token();
      const room={seq:0,rulesVersion,decks:[data.deck],invite:await digest(invite),sessions:[await digest(session)],match:null};
      const written=await DB.prepare('INSERT INTO rooms (id,seq,expires,record) SELECT ?,0,?,? WHERE (SELECT COUNT(*) FROM rooms)<256')
        .bind(id,now+ttl,JSON.stringify(room)).run();
      if (!written.meta.changes) return error(429,'try_later');
      return respond(201,{id,invite,session,state:publicState(room,0)});
    }

    const match=/^\/api\/rooms\/([A-Za-z0-9_-]{32})\/(join|state|move)$/.exec(path);
    if (!match) return error(404,'not_found');
    const [,id,operation]=match;
    const row=await DB.prepare('SELECT seq,record FROM rooms WHERE id=? AND expires>?').bind(id,Date.now()).first();
    if (!row) return error(404,'room_unavailable');
    const room=JSON.parse(row.record);
    const save=async ()=>{
      room.seq=row.seq+1;
      const updated=await DB.prepare('UPDATE rooms SET seq=?,record=? WHERE id=? AND seq=? AND expires>?')
        .bind(room.seq,JSON.stringify(room),id,row.seq,Date.now()).run();
      return updated.meta.changes===1;
    };

    if (operation==='join' && request.method==='POST') {
      const data=await bodyOf(request);
      if (!await matches(data.invite,room.invite)) return error(404,'room_unavailable');
      if (!deckById.has(data.deck) || (deckById.get(data.deck).requiredRules ?? 1)>(room.rulesVersion ?? 1)) return error(400,'invalid_deck');
      const session=token();
      room.invite=null;
      room.sessions.push(await digest(session));
      room.decks.push(data.deck);
      room.match=rules.start(2,crypto.getRandomValues(new Uint32Array(1))[0],undefined,0,room.decks.map(id=>deckById.get(id)));
      room.match.rulesVersion=room.rulesVersion ?? 1;
      if (!await save()) return error(404,'room_unavailable');
      return respond(200,{id,session,state:publicState(room,1)});
    }

    const supplied=request.headers.get('x-podania-session');
    const checks=await Promise.all(room.sessions.map(key=>matches(supplied,key)));
    const player=checks.indexOf(true);
    if (player<0) return error(404,'room_unavailable');
    if (operation==='state' && request.method==='GET') return respond(200,publicState(room,player));
    if (operation==='move' && request.method==='POST') {
      const data=await bodyOf(request),game=room.match;
      if (data.seq!==row.seq) return error(409,'stale_turn');
      if (!game || game.done || game.p!==player) return error(409,'not_your_turn');
      const action=Number.isSafeInteger(data.action) && data.action>=0 ? rules.moves(game)[data.action] : null;
      if (!action) return error(400,'invalid_action');
      rules.turn(game,action,names);
      if (!await save()) return error(409,'stale_turn');
      return respond(200,publicState(room,player));
    }
    return error(405,'invalid_method');
  } catch (reason) {
    return reason.message==='invalid_request' ? error(400,'invalid_request') : error(503,'server_error');
  }
}

export default {fetch:service};
