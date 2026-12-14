// Regelversuch für duellvergleich.cjs. Die öffentliche App lädt dieses Modul nicht.

const originalMoves = moves;
const originalAct = act;
const originalTurn = turn;

function lair(s, l) {
  return locationAt(s, l)?.fear;
}
function openForTravel(s, l) {
  return canArrive(s, l) && !lair(s, l);
}
function entersLair(s, move) {
  if (move.destination !== undefined && lair(s, move.destination)) return true;
  if (!lair(s, move.l)) return false;
  if (isFigure(move.c) || move.c === 'reposition') return true;
  return ['zwierciadlo', 'nurt-wisly', 'wioslo-flisaka'].includes(move.c) &&
    s.units[move.t].l !== move.l;
}
moves = function(s) {
  if (s.done) return [];
  const legal = originalMoves(s).filter(move => move.c !== 'smok-wawelski' && !entersLair(s, move));
  const sites = s.siteIds.map((_, l) => l);
  if (s.step < s.n && s.hands[s.p].includes('smok-wawelski')) {
    const empty = sites.filter(l => openForTravel(s, l) && s.units.every(unit => unit.l !== l));
    for (const l of sites.filter(l => !lair(s, l))) {
      const present = s.units.filter(unit => unit.l === l);
      if (!present.length) legal.push({c:'smok-wawelski', l, t:-1});
      else if (!locationAt(s,l).locked && present.every(unit => !unit.anchored)) {
        for (const destination of empty) legal.push({c:'smok-wawelski', l, t:-1, destination});
      }
    }
  }
  for (const l of sites.filter(l => lair(s, l))) {
    const {dragon} = lair(s,l);
    if (s.hands[s.p].includes('szewczyk-skuba')) {
      for (const from of sites.filter(place => place !== l && openForTravel(s, place))) {
        legal.push({c:'szewczyk-skuba', l:from, t:dragon, sheep:true});
      }
    }
    for (const [witness, unit] of s.units.entries()) {
      if (unit.p === s.p && !unit.mute && unit.l !== l && openForTravel(s, unit.l)) {
        legal.push({c:'retell', l, t:witness, destination:unit.l, calm:true});
      }
    }
  }
  return legal;
};
act = function(s, move) {
  const {c,l,destination} = move;
  if (c === 'smok-wawelski') {
    const present = s.units.filter(unit => unit.l === l);
    for (const unit of present) moveFigure(s, unit, destination);
    originalAct(s, {c,l,t:-1});
    locationAt(s,l).fear = {dragon:s.units.length - 1, step:s.step};
    s.log.push('Drachenhort · eröffnet');
  } else if (move.sheep) {
    const dragon = s.units[move.t];
    moveFigure(s, dragon, l);
    originalAct(s, {c,l,t:-1});
    s.units.at(-1).anchored = true;
    s.log.push('Drachenhort · Schafattrappe');
  } else if (move.calm) {
    moveFigure(s, s.units[lair(s,l).dragon], destination);
    originalAct(s, {c:'pass', l:-1, t:-1});
    s.log.push('Drachenhort · Verjagen');
  } else {
    originalAct(s, move);
    if (c === 'szewczyk-skuba') s.units.at(-1).anchored = true;
  }
  for (const [place] of s.siteIds.entries()) {
    const fear = lair(s, place);
    if (!fear) continue;
    const unit = s.units[fear.dragon];
    if (unit.l !== place || (experiment === 'drache-kurz' && s.step > fear.step)) {
      delete locationAt(s, place).fear;
    }
  }
};
turn = function(s, move) {
  const round = s.round;
  originalTurn(s, move);
  if (s.round !== round) {
    for (const place of Object.values(s.locations)) delete place.fear;
  }
};

function checkDragon() {
  const assert = (condition, why) => { if (!condition) throw Error(why); };
  const s = start(2, 123, 0);
  s.hands = [['smok-wawelski','smok-wawelski'], ['syrenka-warszawska','szewczyk-skuba','zwierciadlo','wladyslaw-lokietek']];
  const unit = (p,l,c='wars') => ({p,l,c,hide:false,mute:false,mirror:false});
  s.units = [unit(0,0), {...unit(1,0),hide:true}, unit(0,1), unit(1,2)];
  assert(!moves(s).some(move => move.c === 'smok-wawelski'), 'Voll und kein Ausweichort');
  s.units.pop();
  s.units[0].anchored = true;
  assert(!moves(s).some(move => move.c === 'smok-wawelski' && move.l === 0), 'Anker lässt sich nicht heimlich übergehen');
  s.units[0].anchored = false;
  s.step = 2;
  assert(!moves(s).some(move => move.c === 'smok-wawelski'), 'Zweite Aktion: Drache verboten');
  assert(moves(s).some(move => move.c === 'reposition' && move.l === 2), 'Zweite Aktion: andere Orte nutzbar');
  s.step = 0;
  const arriving = moves(s).find(move => move.c === 'smok-wawelski' && move.l === 0);
  assert(arriving?.destination === 2, 'Ein legales Ziel für beide Seiten');
  act(s,arriving);
  assert(s.units.length === 4 && s.units[0].l === 2 && s.units[1].l === 2 && s.units[1].hide, 'Beide Seiten weichen aus, auch verborgene Figuren');
  assert(!moves(s).some(move => move.c === 'smok-wawelski' && move.l === 0), 'Auch zweiter eigener Drache bleibt draußen');
  s.p = 1;
  assert(!moves(s).some(move => move.l === 0 && ['syrenka-warszawska','zwierciadlo','reposition','wladyslaw-lokietek'].includes(move.c)),
    'Direkter Eintritt und Bewegung gleichermaßen gesperrt');
  s.step = 1;
  const sheep = moves(s).find(move => move.sheep);
  const calm = moves(s).find(move => move.calm);
  assert(sheep && calm, 'Skuba und der öffentliche Konter sind verfügbar');
  const safe = JSON.parse(JSON.stringify(s));
  act(safe, calm);
  assert(!lair(safe,0) && safe.units[3].l === calm.destination && safe.units.length === s.units.length,
    'Allgemeiner Konter vertreibt den Drachen ohne Figuren zu entfernen');
  const expires = JSON.parse(JSON.stringify(s));
  expires.step++;
  act(expires, {c:'pass', l:-1,t:-1});
  assert(Boolean(lair(expires,0)) === (experiment === 'drache'), 'Dauer über die Folgeaktion hinweg');
  const travel = JSON.parse(JSON.stringify(s));
  travel.p = 0;
  act(travel, moves(travel).find(move => move.c === 'reposition' && move.t === 3));
  assert(!lair(travel,0) && travel.siteIds.every((_,l) => !lair(travel,l)), 'Umzug beendet den Hort ohne neuen Lock');
  s.step = 2;
  assert(moves(s).some(move => move.sheep), 'Skuba darf auch als zweite Aktion locken');
  act(s,sheep);
  assert(!lair(s,0) && s.units[3].l === sheep.l && s.units.at(-1).anchored, 'Schaf räumt den Hort und Skuba hält Stellung');
  s.step = 2;
  assert(moves(s).some(move => move.c === 'syrenka-warszawska' && move.l === 0), 'Nach Skuba wieder regulär erreichbar');
  const locked = start(4, 123, 0);
  locked.step = 3;
  locked.p = 3;
  locked.hands[3] = ['smok-wawelski'];
  assert(moves(locked).some(move => move.c === 'smok-wawelski'), 'Vierter Sitz: erste Aktion erlaubt');
  locked.step = 4;
  locked.p = 0;
  locked.hands[0] = ['smok-wawelski'];
  assert(!moves(locked).some(move => move.c === 'smok-wawelski'), 'Im 2v2 verbraucht jeder seine erste Aktion separat');
}
checkDragon();
