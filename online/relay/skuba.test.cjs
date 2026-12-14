'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {DatabaseSync} = require('node:sqlite');

test('the online Worker validates Skuba targets and preserves existing rooms', async () => {
  const source = execFileSync(process.execPath,[join(__dirname,'build.cjs')]);
  const {default:worker} = await import('data:text/javascript;base64,'+source.toString('base64'));
  const db = new DatabaseSync(':memory:');
  for (const migration of ['0000_rooms.sql','0001_room_rate.sql']) db.exec(readFileSync(join(__dirname,migration),'utf8'));
  const DB = {
    prepare(sql) {
      const statement = db.prepare(sql);
      const command = (...args) => ({
        first: async () => statement.get(...args),
        run: async () => ({meta:statement.run(...args)})
      });
      return {...command(),bind:command};
    },
    batch: commands => Promise.all(commands.map(command=>command.run()))
  };
  async function request(path, data, session) {
    const headers = {'Origin':'https://aleksander94jasicki-a11y.github.io'};
    if (data) headers['Content-Type']='application/json';
    if (session) headers['X-Podania-Session']=session;
    const result = await worker.fetch(new Request('https://relay.test/api/rooms'+path,{
      headers,method:data?'POST':'GET',body:data?JSON.stringify(data):undefined
    }),{DB});
    return {status:result.status,body:await result.json()};
  }

  const legal = [['bazyliszek','Bazyliszek'],['zlota-kaczka','Złota Kaczka'],['syrenka-warszawska','Syrenka Warszawska']];
  for (const [target,name] of [...legal,[null,null]]) {
    const legacy = target===null;
    const created = await request('',{deck:'krakow',...(legacy?{}:{rulesVersion:2})});
    assert.equal(created.status,201);
    const {id,session,invite} = created.body;
    const base = '/'+id;
    const joined = await request(base+'/join',{deck:'warszawa',invite});
    assert.equal(joined.status,200);
    const {record} = db.prepare('SELECT record FROM rooms WHERE id=?').get(id);
    const room = JSON.parse(record);
    const match = room.match;
    match.p=0;
    match.siteIds=['wieza-mariacka','grota-lokietka','karczma-rzym'];
    match.locations=Object.fromEntries(match.siteIds.map(site=>[site,{saga:false,locked:false,closed:false}]));
    match.locations['karczma-rzym'].closed=true;
    match.hands=[['szewczyk-skuba'],['zwierciadlo']];
    const figure=(c,p=1,more={})=>({c,p,l:0,mute:false,hide:false,...more});
    match.units=[...legal.map(([id])=>figure(id)),figure('hejnalista',1,{hide:true}),
      figure('pan-twardowski',1,{anchored:true}),figure('lajkonik',0),figure('jadwiga',1,{l:1})];
    if (legacy) {
      delete room.rulesVersion;
      delete match.rulesVersion;
    }
    db.prepare('UPDATE rooms SET record=? WHERE id=?').run(JSON.stringify(room),id);
    const reopened=await request(base+'/state',null,session);
    const view=reopened.body;
    assert.equal(view.rulesVersion,legacy?1:2);
    assert.equal(view.seq,1);
    assert.deepEqual(view.hand,['szewczyk-skuba']);
    assert.equal(view.opponentHandSize,1);
    assert.equal(JSON.stringify(view).includes('zwierciadlo'),false);
    for (const key of ['hands','deck','drawPile','seed','sessions','invite']) assert.equal(Object.hasOwn(view,key),false);
    assert.ok(!JSON.stringify(view).includes(createHash('sha256').update(session).digest('hex')));
    const lures=view.actions.filter(action=>action.card==='szewczyk-skuba' && action.location==='wieza-mariacka' && action.text.includes('→'));
    assert.equal(lures.length,legacy?1:3);
    for (const action of lures) assert.ok(action.text.endsWith('→ Grota Łokietka · Köder'),action.text);
    if (legacy) assert.ok(lures[0].text.includes('Bazyliszek (Spieler 2)'));
    else {
      const action=lures.find(move=>move.text.includes(name+' (Spieler 2)'));
      assert.ok(action,name);
      assert.equal((await request(base+'/move',{seq:view.seq,action:action.index},joined.body.session)).status,409);
      assert.equal((await request(base+'/move',{seq:view.seq,action:view.actions.length},session)).status,400);
      const played=await request(base+'/move',{seq:view.seq,action:action.index},session);
      assert.equal(played.status,200);
      assert.equal(played.body.seq,2);
      assert.deepEqual(played.body.hand,[]);
      assert.ok(played.body.locations[1].figures.some(unit=>unit.id===target));
      assert.equal(played.body.locations[1].figures.length,2);
      assert.equal(played.body.locations[0].figures.filter(unit=>unit.id==='szewczyk-skuba').length,1);
      assert.equal((await request(base+'/move',{seq:view.seq,action:action.index},session)).status,409);
    }
  }
  db.close();
});
