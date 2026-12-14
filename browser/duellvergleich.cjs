const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const engine = read('index.html').split('<script>')[1].split('const el=id=>')[0];
const data = ['karten.js', 'starter-v0.4.js', 'rezepte-v0.5.js', 'rezepte-v0.6.js']
  .map(file => read('browser/' + file)).join('\n');

const [experiment = 'basis', countArg = '80', firstArg = '1'] = process.argv.slice(2);
const seedCount = Number(countArg);
const firstSeed = Number(firstArg);
if (!Number.isSafeInteger(seedCount) || !Number.isSafeInteger(firstSeed) ||
    seedCount < 1 || firstSeed < 1 || firstSeed + seedCount > 0xffffffff) {
  throw Error('Aufruf: node browser/duellvergleich.cjs basis|chronik|anlauf|drache|drache-kurz|drache-plus|probe|probe-eng <Anzahl Seeds> <Erster Seed>');
}

const program = `
const decks = [...podaniaStarter.decks, ...podaniaRecipes, ...podaniaNewRecipes]
  .filter(deck => ['krakow', 'warszawa', 'mobil', 'schutz', 'pakt', 'stadttor', 'patt', 'wette'].includes(deck.id));

function gameSeed(index) {
  let x = Math.imul(index ^ index >>> 16, 0x21f0aaad);
  x = Math.imul(x ^ x >>> 15, 0x735a2d97);
  return (x ^ x >>> 15) >>> 0;
}

function duel(deckA, deckB, index, firstDeck, swapSeats, stats) {
  const seed = gameSeed(index);
  const first = firstDeck ^ swapSeats;
  const match = start(2, seed, first, 0, [deckA, deckB], experiment === 'drache-plus', (experiment === 'probe' || experiment === 'probe-eng'));
  if (swapSeats) {
    for (const key of ['hands', 'decks', 'starters', 'deckTitles']) match[key].reverse();
  }
  // Keep the same shuffles and three sites in all four legs. Swap the two
  // RNG streams along with who starts, so the mirrored leg changes only seats.
  const randomByOrder = [rng(seed ^ 0x51ed0123), rng(seed ^ 0x85ebca77)];
  let turns = 0;
  while (!match.done) {
    const seat = match.p;
    const move = bot(match, randomByOrder[seat ^ first]);
    const watched = stats.actions;
    watched.lairTurns += Object.values(match.locations).filter(place => place.fear).length;
    if (move.c === 'retell') watched.retell++;
    if (move.c === 'reposition') watched.travel++;
    if (move.c === 'czart-z-karczmy') {
      if (move.wager) {
        watched.risk++;
        if (byId.get(match.decks[seat][0]).type === 'Fertigkeit') watched.riskSuccess++;
      } else watched.safe++;
    }
    if (move.pledge) watched.pledge++;
    if (move.c === 'probe') watched[move.risk ? 'probeRisk' : 'probeSafe']++;
    if (match.hands[seat].includes('smok-wawelski')) {
      watched.dragonInHand++;
      const available = moves(match).some(action => action.c === 'smok-wawelski');
      if (!available) watched.dragonNoMove++;
      if (match.step < match.n && !available) watched.dragonNoFirstMove++;
    }
    if (move.c === 'smok-wawelski') watched.dragon++;
    if (move.sheep) watched.sheep++;
    if (move.calm) watched.calm++;
    if (match.step === 3) {
      const settlement = JSON.parse(JSON.stringify(match));
      act(settlement, move);
      for (let place = 0; place < settlement.siteIds.length; place++) {
        const points = votes(settlement, place);
        if (points.every(value => value === 0)) watched.empty++;
        else if (lead(points) === -1) watched.contested++;
      }
    }
    const before = match.log.length;
    turn(match, move);
    const messages = match.log.slice(before);
    watched.probeHits += messages.filter(line => line === 'Próba losu · Wagnis · +2 Stimmen').length;
    watched.dragonRewards += messages.filter(line => line.includes(' · Drachenhort · +1 Karte')).length;
    watched.bonus += messages.filter(line => line.startsWith('Chronikbonus · ') || line.startsWith('Anlauf · ')).length;
    if (++turns > 12) throw Error('Duell überschreitet zwölf Aktionen.');
  }
  if (turns !== 12) throw Error('Duell endet vorzeitig.');
  const gap = match.score[swapSeats] - match.score[swapSeats ^ 1];
  const started = firstDeck === 0 ? gap : -gap;
  const wins = gap > 0 ? 'a' : gap < 0 ? 'b' : 'ties';
  const order = started > 0 ? 'firstWins' : started < 0 ? 'secondWins' : 'ties';
  stats[wins]++;
  if (order !== 'ties') stats[order]++;
  stats.games++;
  return gap;
}

function stats() {
  return {games:0, a:0, b:0, ties:0, firstWins:0, secondWins:0, mirrorFlips:0,
    actions:{retell:0, travel:0, risk:0, riskSuccess:0, safe:0, pledge:0, empty:0, contested:0, bonus:0, dragonInHand:0, dragonNoMove:0, dragonNoFirstMove:0, dragon:0, sheep:0, calm:0, lairTurns:0, dragonRewards:0, probeRisk:0, probeSafe:0, probeHits:0}};
}

function compare(count, offset) {
  const pairs = {};
  const total = stats();
  for (let a = 0; a < decks.length; a++) {
    for (let b = a; b < decks.length; b++) {
      const left = decks[a], right = decks[b];
      const result = stats();
      for (let index = offset; index < offset + count; index++) {
        const starts = [];
        for (const firstDeck of [0, 1]) {
          const home = duel(left, right, index, firstDeck, 0, result);
          const away = duel(left, right, index, firstDeck, 1, result);
          if (home !== away) throw Error('Platzspiegel weicht ab: ' + [left.id,right.id,index,firstDeck]);
          starts.push(Math.sign(home));
        }
        if (starts[0] !== starts[1]) result.mirrorFlips++;
      }
      pairs[left.id + ' / ' + right.id] = result;
      for (const key of Object.keys(total.actions)) total.actions[key] += result.actions[key];
      for (const key of Object.keys(total).filter(key => key !== 'actions')) total[key] += result[key];
    }
  }
  return {experiment, seedCount:count, firstSeed:offset, total, pairs};
}
`;

const dragonTrial = read('browser/duell-drachenversuch.js');
const variants = {
  drache: dragonTrial,
  'drache-kurz': dragonTrial,
  'drache-plus': '',
  probe: '',
  'probe-eng': '',
  basis: '',
  chronik: `
const play = act;
const endTurn = turn;
const evaluateMove = moveValue;
act = function(s, move) {
  play(s, move);
  if (move.c === 'retell') (s.chronicle ??= {})[move.l] = side(s, s.p);
};
turn = function(s, move) {
  if (s.step + 1 !== 2 * s.n) return endTurn(s, move);
  const trial = JSON.parse(JSON.stringify(s));
  act(trial, move);
  const awards = Object.entries(trial.chronicle ?? {})
    .filter(([place, owner]) => lead(votes(trial, Number(place))) === owner);
  endTurn(s, move);
  for (const [, owner] of awards) {
    s.score[owner]++;
    s.log.push('Chronikbonus · Seite ' + (owner + 1));
  }
  s.chronicle = {};
};
moveValue = function(s, move, team, topIndex) {
  const value = evaluateMove(s, move, team, topIndex);
  const trial = JSON.parse(JSON.stringify(s));
  play(trial, move);
  const active = {...s.chronicle};
  if (move.c === 'retell') active[move.l] = team;
  let bonus = 0;
  for (const [place, owner] of Object.entries(active)) {
    const result = votes(trial, Number(place));
    if (lead(result) === owner) bonus += owner === team ? 2.4 : -2.4;
  }
  return value + bonus;
};
`,
  anlauf: `
const play = act;
act = function(s, move) {
  const figure = s.units[move.t];
  const qualifies = move.c === 'reposition' && !figure.mute &&
    lead(votes(s, move.l)) >= 0 && lead(votes(s, move.l)) !== side(s, s.p);
  play(s, move);
  if (qualifies && figureVotes(s, move.l, figure).points > 0) {
    addVote(figure, 'reposition');
    s.log.push('Anlauf · +1 Stimme');
  }
};
`
};
if (!Object.hasOwn(variants, experiment)) throw Error('Unbekannte Variante: ' + experiment);
const probeAnchor = 'if (figureVotes(s,unit.l,unit).points > 0) {';
if (experiment === 'probe-eng' && !engine.includes(probeAnchor)) throw Error('Position der Probenregel fehlt.');
const activeEngine = experiment === 'probe-eng'
  ? engine.replace(probeAnchor, 'if (!unit.mute && votes(s,unit.l)[1 - s.p] > 0) {')
  : engine;
const result = vm.runInNewContext(data + activeEngine + variants[experiment] + program + '\ncompare(seedCount,firstSeed)', {
  experiment, seedCount, firstSeed
});
process.stdout.write(JSON.stringify(result, null, 2) + '\n');
