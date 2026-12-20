'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {mkdtempSync,readFileSync,rmSync}=require('node:fs');
const {tmpdir}=require('node:os');
const {join}=require('node:path');
const {DatabaseSync}=require('node:sqlite');

const baseline=process.env.PODANIA_BASELINE_RELAY;
const load=source=>import('data:text/javascript;base64,'+source.toString('base64')).then(m=>m.default);
const compiled=()=>load(execFileSync(process.execPath,[join(__dirname,'build.cjs')]));
const origin='https://aleksander94jasicki-a11y.github.io';

function database(file){
  const db=new DatabaseSync(file);
  const DB={
    prepare(sql){
      const statement=db.prepare(sql);
      const bound=(...params)=>({
        first:async()=>statement.get(...params),
        run:async()=>({meta:statement.run(...params)})
      });
      return {...bound(),bind:bound};
    },
    batch:commands=>Promise.all(commands.map(command=>command.run()))
  };
  return {db,DB};
}
async function send(worker,DB,path,data,session){
  const headers={Origin:origin};
  if(data) headers['Content-Type']='application/json';
  if(session) headers['X-Podania-Session']=session;
  const response=await worker.fetch(new Request('https://staging.test/api/rooms'+path,{
    headers,method:data?'POST':'GET',body:data?JSON.stringify(data):undefined
  }),{DB});
  return {status:response.status,body:await response.json()};
}

test('baseline room survives replacing the compiled Worker on the same SQLite file',{
  skip:baseline?false:'Set PODANIA_BASELINE_RELAY to the compiled baseline worker'
},async()=>{
  const before=await load(readFileSync(baseline)), after=await compiled();
  const temp=mkdtempSync(join(tmpdir(),'podania-singleton-relay-'));
  const file=join(temp,'rooms.sqlite');
  let {db,DB}=database(file);
  try {
    for (const name of ['0000_rooms.sql','0001_room_rate.sql']) db.exec(readFileSync(join(__dirname,name),'utf8'));
    const created=await send(before,DB,'',{deck:'warszawa',rulesVersion:4});
    assert.equal(created.status,201);
    const path='/'+created.body.id;
    const joined=await send(before,DB,path+'/join',{deck:'nachtpfad',invite:created.body.invite});
    assert.equal(joined.status,200);
    const keys=[created.body.session,joined.body.session];
    const first=joined.body.state.active;
    const opening=await send(before,DB,path+'/state',null,keys[first]);
    const pass=opening.body.actions.find(action=>action.card==='pass');
    const played=await send(before,DB,path+'/move',{seq:opening.body.seq,action:pass.index},keys[first]);
    assert.equal(played.status,200);
    assert.equal(played.body.seq,2);
    db.close();
    ({db,DB}=database(file));
    const views=await Promise.all(keys.map(key=>send(after,DB,path+'/state',null,key)));
    for(const view of views) {
      assert.equal(view.status,200);
      assert.equal(view.body.rulesVersion,4);
      assert.equal(view.body.seq,2);
      assert.equal(view.body.directFiguresLeft,null);
    }
    assert.deepEqual(views.map(view=>view.body.hand.length),[4,4]);
    const continued=views[1-first].body.actions.find(action=>action.card==='pass');
    const result=await send(after,DB,path+'/move',{seq:2,action:continued.index},keys[1-first]);
    assert.equal(result.status,200);
    assert.equal(result.body.seq,3);
    assert.equal(result.body.rulesVersion,4);

    const next=await send(after,DB,'',{deck:'warszawa',rulesVersion:5});
    assert.equal(next.status,201);
    const newPath='/'+next.body.id;
    const second=await send(after,DB,newPath+'/join',{deck:'warszawa',invite:next.body.invite});
    assert.equal(second.status,200);
    const stored=db.prepare('SELECT record FROM rooms WHERE id=?').get(next.body.id);
    const room=JSON.parse(stored.record);
    for(const seat of [0,1]) assert.equal(new Set([...room.match.hands[seat],...room.match.decks[seat]]).size,15);
    assert.equal(room.match.rulesVersion,5);
    room.match.p=0;
    room.match.step=4;
    room.match.directFigures[0]=2;
    room.match.hands[0]=['syrenka-warszawska','zwierciadlo'];
    room.match.units=[{c:'wars',l:0,p:0,uid:0}];
    db.prepare('UPDATE rooms SET record=? WHERE id=?').run(JSON.stringify(room),next.body.id);
    const capped=await send(after,DB,newPath+'/state',null,next.body.session);
    assert.equal(capped.body.directFiguresLeft,0);
    assert.ok(capped.body.actions.every(action=>action.card!=='syrenka-warszawska'));
    const mirror=capped.body.actions.find(action=>action.card==='zwierciadlo');
    assert.ok(mirror);
    const legal=await send(after,DB,newPath+'/move',{seq:capped.body.seq,action:mirror.index},next.body.session);
    assert.equal(legal.status,200);
    assert.equal(legal.body.directFiguresLeft,0);
    assert.equal(legal.body.seq,capped.body.seq+1);
  } finally {
    db.close();
    rmSync(temp,{recursive:true,force:true});
  }
});
