const singletonDecks = [
  {
    "id": "krakow",
    "title": "Kraków i okolice",
    "deckFormat": 2,
    "cards": {
      "wladyslaw-lokietek": 1,
      "pan-twardowski": 1,
      "hejnalista": 1,
      "pajeczyna": 1,
      "cyrograf": 1,
      "szewczyk-skuba": 1,
      "lajkonik": 1,
      "jadwiga": 1,
      "wawrzus": 1,
      "rekawka": 1,
      "dzwon-zygmunt": 1,
      "czart-z-karczmy": 1,
      "smok-wawelski": 1,
      "klucz-florianski": 1,
      "twardowski-na-ksiezycu": 1
    },
    "sites": [
      "grota-lokietka",
      "karczma-rzym",
      "wieza-mariacka"
    ]
  },
  {
    "id": "warszawa",
    "title": "Warszawa + neutrale Legenden",
    "deckFormat": 2,
    "cards": {
      "bazyliszek": 1,
      "zwierciadlo": 1,
      "syrenka-warszawska": 1,
      "zlota-kaczka": 1,
      "wars": 1,
      "sawa": 1,
      "tarcza-syrenki": 1,
      "grosz-zlotej-kaczki": 1,
      "nurt-wisly": 1,
      "kamien-krzywego-kola": 1,
      "wioslo-flisaka": 1,
      "umowa-z-rybakiem": 1,
      "szewczyk-lutek": 1,
      "switezianka": 1,
      "kwiat-paproci": 1
    },
    "sites": [
      "piwnica-bazyliszka",
      "lochy-palacu-ostrogskich",
      "brzeg-wisly"
    ]
  },
  {
    "id": "nachtpfad",
    "title": "Mond und Drachenfeuer",
    "deckFormat": 2,
    "cards": {
      "twardowski-na-ksiezycu": 1,
      "szewczyk-skuba": 1,
      "smok-wawelski": 1,
      "wars": 1,
      "hejnalista": 1,
      "sawa": 1,
      "wawrzus": 1,
      "pan-twardowski": 1,
      "czart-z-karczmy": 1,
      "rekawka": 1,
      "hej-sokoly": 1,
      "kwiat-paproci": 1,
      "cyrograf": 1,
      "dzwon-zygmunt": 1,
      "pajeczyna": 1
    },
    "sites": [
      "wieza-mariacka",
      "karczma-rzym",
      "grota-lokietka"
    ]
  },
  {
    "id": "luteks-weg",
    "title": "Luteks Weg",
    "deckFormat": 2,
    "cards": {
      "szewczyk-lutek": 1,
      "syrenka-warszawska": 1,
      "szewczyk-skuba": 1,
      "bazyliszek": 1,
      "hejnalista": 1,
      "lajkonik": 1,
      "wars": 1,
      "sawa": 1,
      "zlota-kaczka": 1,
      "zwierciadlo": 1,
      "kwiat-paproci": 1,
      "hej-sokoly": 1,
      "wioslo-flisaka": 1,
      "umowa-z-rybakiem": 1,
      "nurt-wisly": 1
    },
    "sites": [
      "piwnica-bazyliszka",
      "lochy-palacu-ostrogskich",
      "brzeg-wisly"
    ]
  }
];
const singletonLocalDecks = singletonDecks.map(deck=>({...deck,id:'single-'+deck.id}));

function onlinePreset(id, version) {
  const choices = version >= 5 ? singletonDecks : [...podaniaStarter.decks,...podaniaNewRecipes.filter(deck=>deck.requiredRules)];
  return choices.find(deck=>deck.id===id && (deck.requiredRules ?? 1)<=version);
}
