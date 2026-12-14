'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const source = readFileSync(join(__dirname,'sprache.js'),'utf8');
const read = file => readFileSync(join(__dirname,file),'utf8');
const {translate, cards, names, art, effects} = runInNewContext(read('karten.js') + '\n' + read('karten-en.js') + '\n' + source +
  '\n({translate:translateGameText, cards:podaniaCards, names:englishCardNames, art:englishCardArt, effects:englishCards})');

test('English status and history use the right participant labels',()=>{
  const examples = [
    ['Runde 1 von 3 · Am Zug: Ich','Round 1 of 3 · Your turn'],
    ['Runde 2 von 3 · Am Zug: Gegner','Round 2 of 3 · Opponent’s turn'],
    ['Runde 3 von 3 · Am Zug: Spieler 1 (Team 1)','Round 3 of 3 · Turn: Player 1 (Team 1)'],
    ['Ruhm · Ich: 1 / Gegner: 0','Renown · Me: 1 / Opponent: 0'],
    ['Runde 1 · Wieża mariacka','Round 1 · St Mary’s Tower'],
    ['+1 Ruhm für Ich','+1 Renown for Me'],
    ['+1 Ruhm für Gegner','+1 Renown for Opponent'],
    ['Drachenhort von Ich','Your dragon’s lair'],
    ['Drachen zu Sawa (Gegner) nach Brzeg Wisły vertreiben','Drive the dragon to Sawa of the Vistula (Opponent) at Vistula Riverbank'],
    ['Blick auf Złota Kaczka (Gegner)','Gaze at Golden Duck (Opponent)'],
    ['Vertrag mit Władysław Łokietek (Ich)','Make a pact with King Władysław Łokietek (Me)'],
    ['Gerät weitergeben · Spieler 2: Hand zeigen','Pass the device · Player 2: Show hand'],
    ['Ortswette Ich / Gegner','Location bet · Me / Opponent'],
    ['Szewczyk Skuba · Wieża mariacka · Złota Kaczka (Spieler 2) → Brzeg Wisły · Köder',
      'Skuba the Cobbler · St Mary’s Tower · Golden Duck (Player 2) → Vistula Riverbank · Bait'],
    ['Złota Kaczka (Gegner) nach Brzeg Wisły weglocken','Lure Golden Duck (Opponent) to Vistula Riverbank'],
    ['Sagenseite · Endstand Ich 2 / Gegner 1','Legend side · Final tally Me 2 / Opponent 1'],
    ['Wybierz · Bazyliszek','Wybierz · Basilisk'],
    ['Deine Hand · Warszawa i Urzecze','Your hand · Warsaw and the Riverlands']
  ];
  for (const [de,en] of examples) assert.equal(translate(de),en,de);
});

test('all current cards have names, effects, lore and artwork descriptions in English',()=>{
  assert.equal(cards.length,41);
  assert.equal(new Set(Object.values(names)).size,cards.length);
  for (const card of cards) {
    assert.ok(names[card.id] && (!card.art || art[card.id]) && effects[card.id].length===2,card.id);
    assert.equal(translate(card.name),names[card.id],card.id);
  }
});
