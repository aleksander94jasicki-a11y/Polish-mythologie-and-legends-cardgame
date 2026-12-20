'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const {once} = require('node:events');
const {createDuelServer} = require('../online/server.cjs');
const root = join(__dirname,'..');
const read = name => readFileSync(join(root,name),'utf8');
const engine=read('index.html').split('<script>')[1].split('const el=id=>')[0];
const recipeSource=['browser/karten.js','browser/starter-v0.4.js','browser/rezepte-v0.5.js','browser/rezepte-v0.6.js','browser/einzeldecks.js'].map(read).join('\n');
const loadRules=(storage=null)=>runInNewContext(recipeSource+'\n'+engine+'\n'+read('browser/deckbau.js')+
  '\n({start,moves,turn,isFigure,bot,rng,templateDecks,validateDeck,encodeDeckCode,decodeDeckCode,readSavedDecks,onlinePreset,byId})',
  {TextEncoder,TextDecoder,btoa,atob,localStorage:{getItem:()=>storage}});
const r=loadRules();
const pass=s=>r.moves(s).find(move=>move.c==='pass');

test('each local recipe and each versioned online preset starts a valid independent match',()=>{
  assert.equal(r.templateDecks().length,16);
  for (const deck of r.templateDecks()) {
    const version=deck.deckFormat===2?5:4;
    const s=r.start(2,767,0,0,[deck,deck],false,version);
    for(const seat of [0,1]) {
      const pool=[...s.hands[seat],...s.decks[seat]];
      assert.equal(pool.length,version===5?15:10,deck.title);
      if(version===5) assert.equal(new Set(pool).size,15,deck.title);
      assert.equal(new Set(deck.sites).size,3,deck.title);
      assert.ok(pool.every(id=>r.byId.get(id).type!=='Ort'),deck.title);
    }
    const rand=r.rng(67);
    while(!s.done) r.turn(s,r.bot(s,rand));
    assert.equal(s.round,3,deck.title);
  }
  const mixed=r.onlinePreset('warszawa',5);
  assert.match(mixed.title,/neutrale Legenden/);
  assert.equal(Object.keys(mixed.cards).filter(id=>r.byId.get(id).collection==='Warszawa i Urzecze').length,13);
  assert.equal(r.onlinePreset('warszawa',4).cards['zlota-kaczka'],5);
});

test('legacy storage and codes retain retired cards and exact counts; format two validates singleton decks',()=>{
  const legacy={id:'custom-01234567-0000-0000-0000-0123456789ab',title:'Altes Deck',cards:{
    'kramarz-z-rynku':1,'straznik-krzywego-kola':1,'uczen-twardowskiego':1,lajkonik:2,
    jadwiga:2,'pan-twardowski':2,rekawka:1
  },sites:['grota-lokietka','karczma-rzym','wieza-mariacka']};
  const saved=JSON.stringify({version:1,decks:[legacy]});
  const restored=loadRules(saved).readSavedDecks();
  assert.equal(restored.ignored,false);
  assert.equal(JSON.stringify(restored.decks[0]),JSON.stringify(legacy));
  const legacyCode=r.encodeDeckCode(legacy);
  assert.match(legacyCode,/^PODANIA1\./);
  assert.equal(JSON.stringify(r.decodeDeckCode(legacyCode).cards),JSON.stringify(legacy.cards));
  const fresh={...r.onlinePreset('krakow',5),id:legacy.id};
  const latest=r.encodeDeckCode(fresh);
  assert.match(latest,/^PODANIA2\./);
  assert.equal(JSON.stringify(r.decodeDeckCode(latest).cards),JSON.stringify(fresh.cards));
  assert.equal(r.decodeDeckCode(latest).deckFormat,2);
  assert.throws(()=>r.decodeDeckCode(latest.replace('PODANIA2.','PODANIA1.')));
  assert.equal(r.validateDeck({...fresh,sites:[fresh.sites[0],fresh.sites[0],fresh.sites[1]]}),null);
  assert.equal(r.validateDeck({...fresh,cards:{...fresh.cards,lajkonik:2}}),null);
  const retired={...fresh.cards,'kramarz-z-rynku':1};
  delete retired.lajkonik;
  assert.equal(r.validateDeck({...fresh,cards:retired}),null);
});

test('two direct figures leave the third action for movement, a pass or a card effect',()=>{
  const s=r.start(2,7,0,0,[r.onlinePreset('krakow',5),r.onlinePreset('krakow',5)],false,5);
  s.hands[0]=['lajkonik','jadwiga','wawrzus','rekawka'];
  for (const card of ['lajkonik','jadwiga']) {
    r.turn(s,r.moves(s).find(action=>action.c===card && action.l===0));
    r.turn(s,pass(s));
  }
  assert.equal(s.step,4);
  assert.equal(s.directFigures[0],2);
  assert.ok(!r.moves(s).some(action=>r.isFigure(action.c)));
  // Model a figure created by an effect. Existing summon effects in this set move figures already in play.
  s.units.push({...s.units[0],c:'sawa',uid:100});
  assert.equal(s.units.filter(unit=>unit.p===0).length,3);
  assert.equal(s.directFigures[0],2);
  const snapshot=JSON.stringify(s);
  r.turn(s,{c:'wawrzus',l:0,t:-1});
  assert.equal(JSON.stringify(s),snapshot);
  assert.ok(r.moves(s).some(action=>action.c==='reposition'));
  assert.ok(pass(s));
  const skill=r.moves(s).find(action=>action.c==='rekawka');
  assert.ok(skill);
  r.turn(s,skill);
  assert.equal(s.step,5);
  assert.equal(s.directFigures[0],2);
  r.turn(s,pass(s));
  assert.ok(s.pendingRound);
  r.turn(s,r.moves(s)[0]);
  assert.equal(s.round,2);
  assert.equal(s.directFigures.join(),'0,0');
});

test('an effect choice reserves only its original action after two figure plays',()=>{
  const s=r.start(2,17,0,0,[r.onlinePreset('warszawa',5),r.onlinePreset('warszawa',5)],false,5);
  s.step=4;
  s.directFigures[0]=2;
  s.hands[0]=['kwiat-paproci','lajkonik'];
  s.units.push({c:'wars',p:0,l:0,uid:100,moved:true});
  s.decks[0]=['pajeczyna','rekawka','pan-twardowski'];
  const choice=r.moves(s).find(move=>move.c==='kwiat-paproci');
  r.turn(s,choice);
  assert.equal(s.step,4);
  assert.ok(s.pendingFlower);
  const reserved=JSON.stringify(s);
  r.turn(s,{c:'pass',l:-1,t:-1});
  assert.equal(JSON.stringify(s),reserved);
  r.turn(s,r.moves(s)[1]);
  assert.equal(s.step,5);
  assert.equal(s.directFigures[0],2);
  assert.ok(s.hands[0].includes('rekawka'));
});

test('all four public online preset IDs start and play a version five room on the authoritative Node server',async()=>{
  const server=createDuelServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port+'/api/rooms';
  async function send(path,body,token){
    const headers={};
    if(token) headers.Authorization='Bearer '+token;
    if(body) headers['Content-Type']='application/json';
    const res=await fetch(base+path,{headers,method:body?'POST':'GET',body:body?JSON.stringify(body):undefined});
    return [res.status,await res.json()];
  }
  try {
    for (const deck of ['krakow','warszawa','nachtpfad','luteks-weg']) {
      let [status,host]=await send('',{deck,rulesVersion:5});
      assert.equal(status,201);
      const path='/'+host.id;
      const [joined,guest]=await send(path+'/join',{deck,invite:host.invite});
      assert.equal(joined,200);
      const keys=[host.session,guest.session];
      const actor=guest.state.active;
      const [,view]=await send(path+'/state',null,keys[actor]);
      assert.equal(view.rulesVersion,5);
      assert.equal(view.directFiguresLeft,2);
      assert.equal(new Set(view.hand).size,view.hand.length);
      const action=view.actions.find(move=>move.card==='pass');
      [status]=await send(path+'/move',{seq:view.seq,action:action.index},keys[actor]);
      assert.equal(status,200);
      const [,next]=await send(path+'/state',null,keys[1-actor]);
      assert.equal(next.seq,view.seq+1);
      assert.ok(!Object.hasOwn(next,'decks') || typeof next.decks[0]==='string');
    }
  } finally {
    await new Promise(resolve=>server.close(resolve));
  }
});
