const podaniaCards = [
  {
    "id": "wladyslaw-lokietek",
    "name": "Władysław Łokietek",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt wird Łokietek verborgen. Gegner können ihn nicht direkt anvisieren.",
    "lore": "Ein Spinnennetz vor der Höhle soll den Verfolgern den Weg gewiesen haben – fort vom verborgenen König.",
    "art": "browser/wladyslaw-lokietek.webp",
    "artAlt": "Łokietek kauert in einem Felsversteck und blickt nach draußen."
  },
  {
    "id": "pan-twardowski",
    "name": "Pan Twardowski",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Schließt beim Eintritt am eigenen Ort einen Vertrag. Ziehe eine Karte, sofern der Stapel eine enthält.",
    "lore": "Twardowski glaubte, der Teufel könne ihn erst in Rom holen. Dann betrat er ein Wirtshaus namens „Rzym“.",
    "art": "browser/twardowski.webp",
    "artAlt": "Twardowski bei Kerzenlicht über dem besiegelten Vertrag"
  },
  {
    "id": "hejnalista",
    "name": "Hejnalista",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Bricht den Ruf ab: Hier kann bis Rundenende niemand fortziehen.",
    "lore": "Mitten im Ruf bricht die Melodie vom Marienturm ab. Die Sage erzählt von einem Pfeil.",
    "art": null
  },
  {
    "id": "bazyliszek",
    "name": "Bazyliszek",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du hier eine hörbare, sichtbare gegnerische Figur verstummen lassen (0 Stimmen). Ein Spiegel wirft den Blick zurück.",
    "lore": "Im Keller am Krzywe Koło genügt eine einzige Begegnung mit seinem Blick.",
    "art": "browser/bazyliszek.webp",
    "artAlt": "Ein geflügelter Basilisk unter dem Gewölbe eines Kellers"
  },
  {
    "id": "switezianka",
    "name": "Świtezianka",
    "collection": "Legendy Polski",
    "type": "Figur",
    "effect": "Darf beim Eintritt eine eigene Figur von anderswo herbeirufen.",
    "lore": "Am Ufer der Świteź prüft die Gestalt aus Mickiewiczs Ballade ein Treueversprechen.",
    "art": null
  },
  {
    "id": "zwierciadlo",
    "name": "Zwierciadło",
    "collection": "Warszawa i Urzecze",
    "type": "Gegenstand",
    "effect": "An eigene Figur: heilt Verstummen, schützt vor Blicken und erlaubt sofort einen Ortswechsel.",
    "lore": "Ein Spiegel trägt den Blick durch die Dunkelheit zurück zu seinem Ursprung.",
    "art": "browser/zwierciadlo.webp",
    "artAlt": "Im Handspiegel erscheint die Silhouette des Basilisken"
  },
  {
    "id": "pajeczyna",
    "name": "Pajęczyna",
    "collection": "Kraków i okolice",
    "type": "Gegenstand",
    "effect": "Verbirgt eine eigene Figur. Gegner können sie nicht direkt anvisieren.",
    "lore": "Vor dem Höhleneingang hängt ein unversehrtes Netz. Wer würde dahinter einen Flüchtigen suchen?",
    "art": "browser/pajeczyna.webp",
    "artAlt": "Ein Spinnennetz spannt sich quer über einen dunklen Höhleneingang."
  },
  {
    "id": "cyrograf",
    "name": "Cyrograf",
    "collection": "Kraków i okolice",
    "type": "Fertigkeit",
    "effect": "Am Ort einer eigenen Figur: Vertrag schließen und zwei Karten ziehen.",
    "lore": "Twardowskis Unterschrift bindet ihn an den Wortlaut seines Pakts.",
    "art": null
  },
  {
    "id": "grota-lokietka",
    "name": "Grota Łokietka",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Wendet sich, sobald hier eine Figur verborgen ist. Auf der Sagenseite zählen verborgene, hörbare Figuren doppelt.",
    "lore": "Die Kalksteinhöhle bei Ojców gilt in der Sage als Zuflucht des späteren Königs.",
    "art": "browser/grota-lokietka.webp",
    "artAlt": "Ein steiniger Weg führt durch Herbstlaub zum Eingang der Höhle."
  },
  {
    "id": "karczma-rzym",
    "name": "Karczma „Rzym”",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Wendet sich, wenn hier ein Vertrag geschlossen wird. Hat eine Seite hier genau eine Figur und ist sie hörbar, zählt diese auf der Sagenseite doppelt.",
    "lore": "Der Name über der Wirtshaustür erfüllt die Klausel im Vertrag.",
    "art": null
  },
  {
    "id": "wieza-mariacka",
    "name": "Wieża mariacka",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Wendet sich, wenn hier der Ruf abbricht oder ein Basiliskenblick eine Figur verstummen lässt. Auf der Sagenseite zählt jede Seite höchstens eine Stimme.",
    "lore": "Über dem Krakauer Rynek trägt der Wind den Ruf des Trompeters.",
    "art": null
  },
  {
    "id": "szewczyk-skuba",
    "name": "Szewczyk Skuba",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du einen sichtbaren gegnerischen Bazyliszek von hier an einen anderen Ort locken, sofern der Ausgang frei ist.",
    "lore": "Der Schuster bereitet in der Krakauer Drachensage einen Köder für den Drachen vom Wawel vor.",
    "artAlt": "Der Schuster Skuba näht bei Lampenlicht am Köder für den Drachen",
    "art": "browser/szewczyk-skuba.webp"
  },
  {
    "id": "syrenka-warszawska",
    "name": "Syrenka Warszawska",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du eine eigene Figur mit freiem Ausgang von einem anderen Ort hierher rufen.",
    "lore": "Die Warschauer Meerjungfrau verteidigt die Stadt mit Schwert und Schild.",
    "art": "browser/syrenka-warszawska.webp",
    "artAlt": "Die Warschauer Meerjungfrau mit Schwert und Schild."
  },
  {
    "id": "zlota-kaczka",
    "name": "Złota Kaczka",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt an einen leeren Ort ziehst du eine Karte, sofern dein Stapel eine enthält.",
    "lore": "In den Gewölben des Ostrogski-Palasts verspricht die goldene Ente Reichtum unter einer Bedingung.",
    "art": "browser/zlota-kaczka.webp",
    "artAlt": "Eine goldene Ente in einem dunklen Gewölbe."
  },
  {
    "id": "piwnica-bazyliszka",
    "name": "Piwnica Bazyliszka",
    "collection": "Warszawa i Urzecze",
    "type": "Ort",
    "effect": "Wendet sich, wenn hier ein Basiliskenblick eine Figur verstummen lässt. Auf der Sagenseite erhält jede Seite höchstens eine zusätzliche Stimme, wenn sie hier mindestens eine hörbare Figur mit Spiegel oder eine hörbare verborgene Figur hat.",
    "lore": "In einem Warschauer Keller wartet laut der Sage ein Wesen mit tödlichem Blick.",
    "art": null
  },
  {
    "id": "lochy-palacu-ostrogskich",
    "name": "Lochy pałacu Ostrogskich",
    "collection": "Warszawa i Urzecze",
    "type": "Ort",
    "effect": "Wendet sich, wenn hörbare Figuren von mindestens zwei Seiten hier stehen. Auf der Sagenseite erhält jede Seite mit mindestens zwei hörbaren Figuren hier eine zusätzliche Stimme.",
    "lore": "Die Sage von der goldenen Ente führt in Gewölbe unter dem Ostrogski-Palast.",
    "art": null
  },
  {
    "id": "brzeg-wisly",
    "name": "Brzeg Wisły",
    "collection": "Warszawa i Urzecze",
    "type": "Ort",
    "effect": "Wendet sich, sobald eine Figur hierher bewegt wird. Auf der Sagenseite zählen nur hörbare Figuren, die seit ihrem Ausspielen hier stehen.",
    "lore": "Die Warschauer Meerjungfrau ist mit der Weichsel verbunden.",
    "art": null
  }
];
