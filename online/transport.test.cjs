'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {once} = require('node:events');
const {createDuelServer} = require('./server.cjs');

test('private online 1v1 preserves hands, legal turns, and ordered updates', async () => {
  const server = createDuelServer().listen(0,'127.0.0.1');
  await once(server,'listening');
  const url = 'http://127.0.0.1:'+server.address().port+'/api/rooms';
  const send = async (path,data,session) => {
    const headers={};
    if (session) headers.Authorization='Bearer '+session;
    if (data) headers['Content-Type']='application/json';
    const res=await fetch(url+path,{method:data?'POST':'GET',headers,body:data?JSON.stringify(data):undefined});
    return {status:res.status,body:await res.json()};
  };
  try {
    const legacy=await send('',{deck:'krakow'});
    assert.equal(legacy.body.state.rulesVersion,1);
    const lateJoin=await send('/'+legacy.body.id+'/join',{deck:'warszawa',invite:legacy.body.invite});
    assert.equal(lateJoin.body.state.rulesVersion,1);
    const host=await send('',{deck:'krakow',rulesVersion:2});
    assert.equal(host.body.state.rulesVersion,2);
    assert.equal(host.status,201);
    const {id,invite,session} = host.body;
    const path = '/'+id;
    assert.equal((await send(path+'/state')).status,404);
    const guest=await send(path+'/join',{deck:'warszawa',invite});
    assert.equal(guest.status,200);
    assert.equal((await send(path+'/join',{deck:'warszawa',invite})).status,404);
    const sessions=[session,guest.body.session];
    for(let step=0;step<12;step++){
      const views=await Promise.all(sessions.map(key=>send(path+'/state',null,key)));
      const [a,b]=views.map(result=>result.body);
      assert.ok(views.every(result=>result.status===200));
      for (const view of [a,b]) {
        assert.equal(view.seq,step+1);
        assert.equal(view.rulesVersion,2);
        for (const key of ['hands','opponentHand','seed','deck','drawPile','sessions','invite']) assert.equal(Object.hasOwn(view,key),false);
        assert.equal(view.player,a===view?0:1);
      }
      assert.deepEqual(a.scores,b.scores);
      assert.equal(a.opponentHandSize,b.hand.length);
      const actor=a.active, next=[a,b][actor];
      assert.equal([a,b][1-actor].actions.length,0);
      const wrong=await send(path+'/move',{seq:next.seq,action:0},sessions[1-actor]);
      assert.equal(wrong.status,409);
      const invalid=await send(path+'/move',{seq:next.seq,action:next.actions.length},sessions[actor]);
      assert.equal(invalid.status,400);
      const valid=await send(path+'/move',{seq:next.seq,action:0},sessions[actor]);
      assert.equal(valid.status,200);
      assert.equal(valid.body.seq,next.seq+1);
      const stale=await send(path+'/move',{seq:next.seq,action:0},sessions[actor]);
      assert.equal(stale.status,409);
      if (step===11) assert.equal(valid.body.finished,true);
    }
  } finally {
    await new Promise((resolve,reject)=>server.close(error=>error?reject(error):resolve()));
  }
});
