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
const engine = read('index.html').split('<script>')[1].split('const el=id=>')[0];
const rules = runInNewContext(read('browser/karten.js')+'\n'+read('browser/starter-v0.4.js')+'\n'+engine+
  '\n({start,moves,turn,bot,actionsPerRound})');
const pass = state => rules.moves(state).find(move=>move.c==='pass');

test('three actions per seat keep the scored board in place until confirmation',()=>{
  for (const players of [2,3,4]) {
    const state=rules.start(players,19,0);
    assert.equal(rules.actionsPerRound(state),3);
    state.hands[0]=['hejnalista','pan-twardowski','szewczyk-skuba','pajeczyna'];
    rules.turn(state,rules.moves(state).find(move=>move.c==='hejnalista'));
    for (let i=1;i<3*players;i++) rules.turn(state,pass(state));
    assert.equal(state.round,1);
    assert.equal(state.units[0].c,'hejnalista');
    assert.equal(state.score[0],1);
    assert.equal(rules.moves(state).map(move=>move.c).join(),'confirm-round');
    const before=JSON.stringify(state);
    rules.turn(state,{c:'pass',l:-1,t:-1});
    assert.equal(JSON.stringify(state),before);
    const draw=state.hands.map((hand,p)=>hand.length+Math.min(3,state.decks[p].length));
    rules.turn(state,rules.moves(state)[0]);
    assert.equal(state.round,2);
    assert.equal(state.units.length,0);
    assert.equal(state.pendingRound,undefined);
    assert.equal(state.hands.map(hand=>hand.length).join(),draw.join());
    assert.equal(state.score[0],1);
    for (let i=0;i<3*players;i++) rules.turn(state,pass(state));
    rules.turn(state,rules.moves(state)[0]);
    for (let i=0;i<3*players;i++) rules.turn(state,pass(state));
    assert.equal(state.done,false);
    rules.turn(state,rules.moves(state)[0]);
    assert.equal(state.done,true);
  }
});

test('online round confirmation is authorized exactly once and survives reconnect',async()=>{
  const server=createDuelServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port+'/api/rooms';
  async function send(path,body,token) {
    const headers={};
    if (token) headers.Authorization='Bearer '+token;
    if (body) headers['Content-Type']='application/json';
    const res=await fetch(base+path,{headers,method:body?'POST':'GET',body:body?JSON.stringify(body):undefined});
    return {status:res.status,body:await res.json()};
  }
  try {
    for (const rulesVersion of [2,3]) {
      const {body:host}=await send('',{deck:'krakow',rulesVersion});
      const path='/'+host.id;
      const {body:guest}=await send(path+'/join',{deck:'warszawa',invite:host.invite});
      const tokens=[host.session,guest.session];
      const turns=rulesVersion===3?6:4;
      assert.equal(guest.state.rulesVersion,rulesVersion);
      for (let move=0;move<turns;move++) {
        const {body:seat}=await send(path+'/state',null,tokens[0]);
        const actor=seat.active;
        const {body:view}=actor===0?{body:seat}:await send(path+'/state',null,tokens[1]);
        const action=move===0?view.actions.find(action=>action.card!=='pass'):view.actions.find(action=>action.card==='pass');
        assert.equal((await send(path+'/move',{seq:view.seq,action:action.index},tokens[actor])).status,200);
      }
      const {body:hostView}=await send(path+'/state',null,tokens[0]);
      const {body:guestView}=await send(path+'/state',null,tokens[1]);
      assert.equal(hostView.pendingRound,rulesVersion===3);
      assert.equal(hostView.round,rulesVersion===3?1:2);
      if (rulesVersion===2) continue;
      const active=hostView.active;
      const current=[hostView,guestView][active];
      assert.equal(current.actions[0].card,'confirm-round');
      assert.equal([hostView,guestView][1-active].actions.length,0);
      assert.ok(current.locations.some(site=>site.figures.length));
      assert.equal(current.opponentHandSize,[hostView,guestView][1-active].hand.length);
      for (const key of ['hands','drawPile','seed','sessions','invite']) assert.equal(Object.hasOwn(current,key),false);
      const action={seq:current.seq,action:current.actions[0].index};
      assert.equal((await send(path+'/move',action,tokens[1-active])).status,409);
      const both=await Promise.all([send(path+'/move',action,tokens[active]),send(path+'/move',action,tokens[active])]);
      assert.deepEqual(both.map(result=>result.status).sort(),[200,409]);
      const {body:next}=await send(path+'/state',null,tokens[1-active]);
      assert.equal(next.round,2);
      assert.equal(next.pendingRound,false);
      assert.ok(next.locations.every(site=>!site.figures.length));
      assert.deepEqual(next.scores,current.scores);
    }
  } finally {
    await new Promise(resolve=>server.close(resolve));
  }
});
