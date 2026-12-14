const testDuelGroups = [
  ['Spielstile', ['pakt','mobil','schutz','druck','stoerung']],
  ['Mischrezepte', ['wette','patt','stadttor']],
  ['Starter', ['krakow','warszawa']]
];

const testDuelGuides = {
  pakt: ['Wähle beim Czart zwischen einer sicheren Figur und einem Pakt für zwei Zusatzstimmen.',
    'Deckt der Pakt keine Fertigkeit auf, verstummt der Czart.', 'czart-z-karczmy'],
  mobil: ['Hole mit Syrenka eine eigene Figur von einem anderen Ort und verschiebe so den Druck.',
    'Gesperrte Ausgänge und Zuzugsverbote begrenzen deine besten Züge.', 'syrenka-warszawska'],
  schutz: ['Verbirg mit Sawa eine eigene Figur. Jadwiga macht verstummte Figuren wieder hörbar.',
    'Ein Basiliskenblick verfehlt verborgene Figuren. Gegner können an anderen Orten punkten.', 'sawa'],
  druck: ['Spiele Lajkonik dorthin, wo deine Seite noch keine Figur hat. So startet er mit zwei Stimmen.',
    'Wenn du deine Figuren verteilst, kannst du einen umkämpften Ort schwerer verstärken.', 'lajkonik'],
  stoerung: ['Lass mit dem Basilisken eine sichtbare Figur verstummen oder setze mit Hejnalista neue Effekte aus.',
    'Ein Spiegel wirft den Blick zurück. Verborgene Figuren sind kein Ziel.', 'bazyliszek'],
  wette: ['Mische den Pakt des Czart mit dem gezielten Verstummen durch Twardowski auf dem Mond.',
    'Beide Effekte verlieren Druck gegen Verbergen oder während der Hejnalista Karteneffekte aussetzt.', 'twardowski-na-ksiezycu'],
  patt: ['Lutek kann das Ziehen mit allen teilen und einen Verbündeten aus einem umkämpften Ort bewegen.',
    'Beim Teilen ziehen Gegner ebenfalls. Eine gesperrte Ausreise kann deine Figur am Ort festhalten.', 'szewczyk-lutek'],
  stadttor: ['Mische Schutz mit gezielter Vertreibung. Smok drängt eine sichtbare Figur an einen leeren Ort.',
    'Verborgene oder gesicherte Figuren bleiben stehen. Ein voller Tisch lässt keinen Fluchtort.', 'smok-wawelski'],
  krakow: ['Verbirg Łokietek und ziehe mit Twardowski weitere Karten.',
    'Das Deck hat wenig Bewegung durch Karteneffekte. Wähle den ersten Ort bewusst.', 'pan-twardowski'],
  warszawa: ['Besetze leere Orte mit der Goldenen Ente, um beim Ausspielen nachzuziehen.',
    'Besetzt der Gegner die Orte früh, entfallen diese Zieheffekte.', 'zlota-kaczka']
};

function initTestDuels() {
  const drawer = el('test-duels');
  const modeSelect = el('test-duel-mode');
  const seats = ['a','b'].map(key => el('test-deck-'+key));
  const decks = new Map([...allDeckRecipes,...podaniaStarter.decks].map(deck => [deck.id,deck]));

  for (const select of seats) {
    for (const [title,ids] of testDuelGroups) {
      const group = document.createElement('optgroup');
      group.label = title;
      group.append(...ids.map(id => option(id,decks.get(id).title)));
      select.append(group);
    }
  }
  seats[0].value = 'pakt';
  seats[1].value = 'mobil';

  function showGuide(seat) {
    const info = el('test-guide-'+(seat === 0 ? 'a' : 'b'));
    const [strategy,weakness,key] = testDuelGuides[seats[seat].value];
    info.replaceChildren();
    detailText(info,'dt','Strategie');
    detailText(info,'dd',strategy);
    detailText(info,'dt','Schwäche');
    detailText(info,'dd',weakness);
    detailText(info,'dt','Schlüsselkarte');
    const card = byId.get(key);
    const inspect = button(detailText(info,'dd',''),card.name,() => showHandInfo(card));
    inspect.setAttribute('aria-haspopup','dialog');
  }
  for (let seat = 0; seat < seats.length; seat++) {
    seats[seat].onchange = () => showGuide(seat);
    showGuide(seat);
  }
  modeSelect.onchange = () => {
    const local = modeSelect.value === '2';
    el('test-deck-a-label').textContent = local ? 'Deck für Spieler 1' : 'Dein Rezept';
    el('test-deck-b-label').textContent = local ? 'Deck für Spieler 2' : 'Gegnerrezept';
  };
  el('test-duel-swap').onclick = () => {
    [seats[0].value,seats[1].value] = [seats[1].value,seats[0].value];
    showGuide(0);
    showGuide(1);
  };
  function startFromDrawer(nextMode, selected, source) {
    drawer.open = false;
    el('match-setup').open = false;
    beginDuel(nextMode,selected,false,source);
    el('duel-table').focus();
  }
  el('test-duel-form').onsubmit = event => {
    event.preventDefault();
    startFromDrawer(Number(modeSelect.value),seats.map(select => decks.get(select.value)),'recipe');
  };
  el('test-duel-return').onclick = () => startFromDrawer(1,podaniaStarter.decks,'starter');
  if (new URLSearchParams(location.search).get('testduell') === '1') drawer.open = true;
}
