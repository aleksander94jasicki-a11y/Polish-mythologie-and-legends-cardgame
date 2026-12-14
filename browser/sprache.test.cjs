'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');
const source = readFileSync(join(__dirname,'sprache.js'),'utf8');
const translate = runInNewContext(source + '\ntranslateGameText');

test('English status and history use the right participant labels',()=>{
  const examples = [
    ['Runde 1 von 3 · Am Zug: Ich','Round 1 of 3 · Your turn'],
    ['Runde 2 von 3 · Am Zug: Gegner','Round 2 of 3 · Opponent’s turn'],
    ['Runde 3 von 3 · Am Zug: Spieler 1 (Team 1)','Round 3 of 3 · Turn: Player 1 (Team 1)'],
    ['Ruhm · Ich: 1 / Gegner: 0','Renown · Me: 1 / Opponent: 0'],
    ['Runde 1 · Wieża mariacka','Round 1 · Wieża mariacka'],
    ['+1 Ruhm für Ich','+1 Renown for Me'],
    ['+1 Ruhm für Gegner','+1 Renown for Opponent'],
    ['Drachenhort von Ich','Your dragon’s lair'],
    ['Drachen zu Sawa (Gegner) nach Brzeg Wisły vertreiben','Drive the dragon to Sawa (Opponent) at Brzeg Wisły'],
    ['Blick auf Złota Kaczka (Gegner)','Gaze at Złota Kaczka (Opponent)'],
    ['Vertrag mit Władysław Łokietek (Ich)','Make a pact with Władysław Łokietek (Me)'],
    ['Gerät weitergeben · Spieler 2: Hand zeigen','Pass the device · Player 2: Show hand'],
    ['Ortswette Ich / Gegner','Location bet · Me / Opponent']
  ];
  for (const [de,en] of examples) assert.equal(translate(de),en,de);
});
