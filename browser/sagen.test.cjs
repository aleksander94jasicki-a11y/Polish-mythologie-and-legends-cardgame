'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {runInNewContext}=require('node:vm');
const read=name=>readFileSync(join(__dirname,'..',name),'utf8');
const engine=read('index.html').split('<script>')[1].split('const el=id=>')[0];
const check=(source=engine)=>runInNewContext(read('browser/karten.js')+'\n'+read('browser/starter-v0.4.js')+
  '\n'+read('browser/rezepte-v0.5.js')+'\n'+read('browser/rezepte-v0.6.js')+'\n'+source+
  '\n({start,moves,act,turn,isSilenced,votes,bot,rng,podaniaRecipes,podaniaNewRecipes,podaniaStarter})');
const rules=check();
const choose=(s,id,l,target=-1)=> {
  const m=rules.moves(s).find(m=>m.c===id && m.l===l && m.t===target);
  assert.ok(m,id+' legal at '+l+'/'+target);
  return m;
};
function field(){
  const s=rules.start(2,7,0);
  s.siteIds=['wieza-mariacka','grota-lokietka','brzeg-wisly'];
  s.locations=Object.fromEntries(s.siteIds.map(id=>[id,{saga:false,locked:false,closed:false}]));
  return s;
}
function unit(s,c,l,p,extra={}) {
  const token={c,l,p,uid:s.nextFigureId++,arrival:++s.arrivalId,hide:false,mute:false,...extra};
  s.units.push(token);
  return token;
}

test('the call suspends new effects globally while preserving prior states',()=>{
  const s=field();
  const hidden=unit(s,'wladyslaw-lokietek',1,0,{hide:true});
  s.locations['grota-lokietka'].saga=true;
  s.locations['brzeg-wisly'].saga=true;
  const river=unit(s,'sawa',2,1);
  assert.equal(rules.votes(s,1)[0],2);
  assert.equal(rules.votes(s,2)[1],0);
  s.hands[0]=['hejnalista','pan-twardowski','cyrograf'];
  rules.act(s,choose(s,'hejnalista',0));
  assert.equal(s.suppressed,true);
  assert.equal(hidden.hide,true);
  assert.equal(rules.votes(s,1)[0],1);
  assert.equal(rules.votes(s,2)[1],1);
  assert.equal(rules.isSilenced(s,river),false);
  assert.ok(!rules.moves(s).some(m=>m.c==='cyrograf'));
  const before=s.decks[0].length;
  rules.act(s,choose(s,'pan-twardowski',2));
  assert.equal(s.decks[0].length,before);
});

test('mirror abides by adjacent travel and only undoes gaze silence',()=>{
  const s=field();
  const own=unit(s,'wars',0,0);
  s.p=1;
  s.hands[1]=['bazyliszek'];
  rules.act(s,choose(s,'bazyliszek',0,0));
  // The tower keeps the most recent arrival; check the gaze at another location separately.
  assert.equal(s.hands[0].at(-1),'wars');
  assert.equal(s.units.length,1);
  assert.equal(s.locations['wieza-mariacka'].saga,true);
  const m=field();
  m.p=1;
  m.hands[1]=['bazyliszek'];
  const ally=unit(m,'wars',1,0);
  rules.act(m,choose(m,'bazyliszek',1,0));
  m.p=0;
  m.hands[0]=['zwierciadlo'];
  rules.act(m,choose(m,'zwierciadlo',1,0));
  assert.equal(ally.mute,false);
  assert.equal(m.units.find(u=>u.c==='bazyliszek').mute,true);
  const other=unit(m,'lajkonik',0,0,{mute:true});
  m.hands[0]=['zwierciadlo'];
  const otherIndex=m.units.indexOf(other);
  assert.ok(!rules.moves(m).some(x=>x.c==='zwierciadlo' && x.t===otherIndex && x.l===2));
  rules.act(m,choose(m,'zwierciadlo',1,otherIndex));
  assert.equal(other.mute,true);
});

test('river silence ends on departure and the moved figure keeps genuine statuses',()=>{
  const s=field();
  const wars=unit(s,'wars',1,1);
  s.p=0;
  s.hands[0]=['szewczyk-skuba'];
  const lure=rules.moves(s).find(m=>m.c==='szewczyk-skuba' && m.t===0 && m.destination===2);
  assert.ok(lure);
  rules.act(s,lure);
  assert.equal(rules.isSilenced(s,wars),true);
  assert.equal(rules.votes(s,2)[1],0);
  assert.equal(wars.mute,false);
  assert.equal(wars.bonus,1);
  s.p=1;
  rules.act(s,choose(s,'reposition',1,0));
  assert.equal(rules.isSilenced(s,wars),false);
  assert.equal(wars.bonus,1);
});

test('Świtezianka summons despite silence, while the tower keeps only the latest arrival',()=>{
  const s=field();
  unit(s,'lajkonik',1,0);
  s.hands[0]=['switezianka'];
  rules.act(s,choose(s,'switezianka',0,0));
  assert.equal(s.locations['wieza-mariacka'].saga,true);
  assert.equal(s.units.length,1);
  assert.equal(s.units[0].c,'lajkonik');
  assert.equal(s.hands[0].at(-1),'switezianka');
});

if (process.argv.includes('--compare')) {
  const before=check(engine.replace("if (newLegends(s)) {\n      const others=s.units.find","if (false) {\n      const others=s.units.find")
    .replace("if (newLegends(s) && empty) draw(s,p,1);","if (false) draw(s,p,1);"));
  const deckA=rules.podaniaRecipes.find(d=>d.id==='schutz');
  const deckB=rules.podaniaNewRecipes.find(d=>d.id==='patt');
  function sample(r){
    const totals={played:{rekawka:0,'wioslo-flisaka':0},wins:[0,0],draws:0};
    for (let seed=130;seed<154;seed++) for (const first of [0,1]) for (const flip of [0,1]) {
      const match=r.start(2,seed,first,0,flip?[deckB,deckA]:[deckA,deckB]);
      const rand=r.rng(seed^0xb1);
      while(!match.done) {
        const move=r.bot(match,rand);
        if (Object.hasOwn(totals.played,move.c)) totals.played[move.c]++;
        r.turn(match,move);
      }
      const ranked=flip?[match.score[1],match.score[0]]:match.score;
      if(ranked[0]===ranked[1]) totals.draws++;
      else totals.wins[Number(ranked[1]>ranked[0])]++;
    }
    return totals;
  }
  console.log(JSON.stringify({partiesPerVariant:96,before:sample(before),buffs:sample(rules)}));
}

test('dragon scatters both sides and returns trapped figures to their owner',()=>{
  const make=()=>{
    const s=field();
    unit(s,'sawa',0,0);
    unit(s,'syrenka-warszawska',0,1,{hide:true});
    s.hands[0]=['smok-wawelski'];
    return s;
  };
  const s=make(), duplicate=make();
  rules.act(s,choose(s,'smok-wawelski',0));
  rules.act(duplicate,choose(duplicate,'smok-wawelski',0));
  assert.equal(JSON.stringify(s.units),JSON.stringify(duplicate.units));
  assert.equal(s.units.filter(u=>u.l===0).map(u=>u.c).join(),'smok-wawelski');
  const trapped=make();
  unit(trapped,'smok-wawelski',0,1);
  unit(trapped,'smok-wawelski',1,1);
  unit(trapped,'smok-wawelski',2,0);
  rules.act(trapped,choose(trapped,'smok-wawelski',0));
  assert.ok(trapped.hands[0].includes('sawa'));
  assert.ok(trapped.hands[1].includes('syrenka-warszawska'));
  assert.ok(trapped.hands[1].includes('smok-wawelski'));
  assert.equal(trapped.units.length,3);
  const only=make();
  only.locations['brzeg-wisly'].closed=true;
  rules.act(only,choose(only,'smok-wawelski',0));
  assert.equal(only.units.filter(u=>u.l===1).length,2);
});

test('entry effects resolve before flight and travel-triggered dragon clear runs once',()=>{
  for (const card of ['hejnalista','bazyliszek','wladyslaw-lokietek']) {
    const s=field();
    unit(s,'smok-wawelski',1,1);
    s.hands[0]=[card];
    rules.act(s,choose(s,card,1,card==='bazyliszek'?0:-1));
    assert.equal(s.units.filter(u=>u.l===1).length,2,card);
  }
  const s=field();
  unit(s,'smok-wawelski',0,0);
  unit(s,'wars',1,1);
  unit(s,'sawa',1,0);
  rules.act(s,choose(s,'reposition',1,0));
  assert.equal(s.units.map(u=>u.c).sort().join(),'sawa,smok-wawelski,wars');
  assert.equal(s.units.filter(u=>u.l===1).map(u=>u.c).join(),'smok-wawelski');
  const test=field();
  test.dragonRewardUsed=[false,false];
  test.hands[0]=['smok-wawelski','szewczyk-skuba'];
  test.step=2;
  unit(test,'smok-wawelski',0,1);
  assert.ok(!rules.moves(test).some(m=>m.c==='smok-wawelski'));
  const sheep=rules.moves(test).find(m=>m.sheep);
  assert.ok(sheep);
  rules.act(test,sheep);
  assert.ok(!test.units.some(u=>u.c==='smok-wawelski' && u.l===0));
});

test('Lutek shares and travels once, moon Twardowski silences once, and song boosts existing humans only',()=>{
  const s=field();
  s.hands[0]=['szewczyk-lutek','twardowski-na-ksiezycu','hej-sokoly','hej-sokoly'];
  const human=unit(s,'wars',1,0), allied=unit(s,'sawa',2,0,{mute:true});
  const rival=unit(s,'jadwiga',1,1), mythical=unit(s,'zlota-kaczka',0,1);
  const share=rules.moves(s).find(m=>m.c==='szewczyk-lutek' && m.t===0 && m.destination===0);
  assert.ok(share);
  const opposing=s.hands[1].length;
  rules.act(s,share);
  assert.equal(s.hands[1].length,opposing+1);
  assert.equal(human.l,0);
  const silence=rules.moves(s).find(m=>m.c==='twardowski-na-ksiezycu' && m.t===2 && m.destination===2);
  assert.ok(silence);
  rules.act(s,silence);
  assert.equal(rival.mute,true);
  const later=unit(s,'szewczyk-skuba',2,0);
  const moon=s.units.find(u=>u.c==='twardowski-na-ksiezycu');
  rules.act(s,choose(s,'reposition',1,s.units.indexOf(moon)));
  assert.equal(later.mute,false);
  rules.act(s,choose(s,'hej-sokoly',-1));
  assert.equal(rival.bonus,1);
  assert.equal(mythical.bonus,undefined);
  assert.equal(allied.bonus,1);
  assert.equal(rules.votes(s,2)[0],0);
  assert.ok(!rules.moves(s).some(m=>m.c==='hej-sokoly'));
  const newcomer=unit(s,'wladyslaw-lokietek',1,0);
  assert.equal(newcomer.bonus,undefined);
});

test('fern privately selects from the top three and the tunnel offer expires only unplayed marked copies',()=>{
  const s=field();
  const traveller=unit(s,'sawa',1,0,{moved:true});
  s.hands[0]=['kwiat-paproci'];
  s.decks[0]=['pajeczyna','rekawka','pan-twardowski','cyrograf'];
  const startingStep=s.step;
  rules.turn(s,choose(s,'kwiat-paproci',1,0));
  assert.equal(s.pendingFlower,true);
  assert.equal(s.step,startingStep);
  assert.equal(rules.moves(s).length,3);
  rules.turn(s,rules.moves(s)[1]);
  assert.equal(s.pendingFlower,undefined);
  assert.equal(s.step,startingStep+1);
  assert.equal(s.hands[0].join(),'rekawka');
  assert.equal(s.decks[0].join(),'cyrograf,pajeczyna,pan-twardowski');
  assert.ok(!s.log.join().includes('Rękawka'));
  assert.equal(traveller.fern,true);
  assert.equal(rules.votes(s,1)[0],2);
  const a=field();
  a.siteIds[1]='lochy-palacu-ostrogskich';
  a.locations[a.siteIds[1]]={saga:true,locked:false,closed:false};
  unit(a,'sawa',1,0);
  a.hands[0]=['lajkonik'];
  a.decks[0]=['lajkonik','pajeczyna'];
  const hoard=rules.moves(a).find(m=>m.c==='cellar-boon' && m.hoard);
  assert.ok(hoard);
  rules.act(a,hoard);
  assert.equal(a.marked[0].lajkonik,1);
  rules.act(a,choose(a,'lajkonik',0));
  assert.equal(a.marked[0].lajkonik,0);
  assert.ok(!rules.moves(a).some(m=>m.c==='cellar-boon'));
  for(let i=0;i<6;i++) rules.turn(a,rules.moves(a).find(m=>m.c==='pass'));
  rules.turn(a,rules.moves(a)[0]);
  assert.equal(a.hands[0].join(),'lajkonik');
});

test('saved decks retain archival IDs and active recipes stay legal',()=>{
  const validate=runInNewContext(read('browser/karten.js')+'\n'+read('browser/starter-v0.4.js')+'\n'+read('browser/rezepte-v0.5.js')+
    '\n'+read('browser/rezepte-v0.6.js')+'\n'+engine+'\n'+read('browser/deckbau.js')+
    '\n({validateDeck,encodeDeckCode,decodeDeckCode,editableCard,podaniaRecipes,podaniaNewRecipes,podaniaStarter})',{TextEncoder,TextDecoder,btoa,atob});
  const archived=['kramarz-z-rynku','straznik-krzywego-kola','uczen-twardowskiego'];
  const id='custom-01234567-0000-0000-0000-0123456789ab';
  const draft={...validate.podaniaRecipes[0], id, cards:{
    'kramarz-z-rynku':1,'straznik-krzywego-kola':1,'uczen-twardowskiego':1,lajkonik:2,
    jadwiga:2,'pan-twardowski':2,rekawka:1
  }};
  assert.ok(validate.validateDeck(draft));
  const decoded=validate.decodeDeckCode(validate.encodeDeckCode(draft));
  assert.equal(JSON.stringify(decoded.cards),JSON.stringify(draft.cards));
  for (const card of archived) assert.equal(validate.editableCard(card),false);
  for (const recipe of [...validate.podaniaRecipes,...validate.podaniaNewRecipes]) {
    assert.ok(validate.validateDeck({...recipe,id}),recipe.title);
    assert.ok(archived.every(card=>!Object.hasOwn(recipe.cards,card)));
  }
  for (const deck of validate.podaniaStarter.decks) {
    assert.equal(Object.values(deck.cards).reduce((total,copies)=>total+copies,0),10);
    assert.ok(archived.every(card=>!Object.hasOwn(deck.cards,card)));
  }
});
if (process.argv.includes('--compare')) {
  const drafts=rules.podaniaNewRecipes.filter(deck=>deck.requiredRules===4);
  for (const [a,b] of [[drafts[0],drafts[1]],[drafts[0],rules.podaniaStarter.decks[1]],[drafts[1],rules.podaniaStarter.decks[0]]]) {
    const totals={deckOne:a.id,deckTwo:b.id,played:{'twardowski-na-ksiezycu':0,'szewczyk-lutek':0,'hej-sokoly':0,'kwiat-paproci':0},result:[0,0,0]};
    for(let seed=201;seed<=224;seed++) for(const first of [0,1]) for(const swap of [false,true]) {
      const s=rules.start(2,seed,first,0,swap?[b,a]:[a,b]), rand=rules.rng(seed^11911);
      while(!s.done) {
        const move=rules.bot(s,rand);
        if(Object.hasOwn(totals.played,move.c)) totals.played[move.c]++;
        rules.turn(s,move);
      }
      if(s.score[0]===s.score[1]) totals.result[2]++;
      else totals.result[Number((s.score[1]>s.score[0])!==swap)]++;
    }
    console.log(JSON.stringify(totals));
  }
}
