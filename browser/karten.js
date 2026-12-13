const podaniaCards = [
  {
    "id": "wladyslaw-lokietek",
    "name": "Władysław Łokietek",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Verbirgt sich beim Eintritt.",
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
    "effect": "Lässt eine hörbare, sichtbare gegnerische Figur am Ort verstummen. Ein Spiegel wirft den Blick zurück.",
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
    "effect": "Verbirgt eine eigene Figur vor gegnerischer Zielwahl.",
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
    "effect": "Verbergen weckt die Höhle. Verborgene Stimmen zählen dann doppelt.",
    "lore": "Die Kalksteinhöhle bei Ojców gilt in der Sage als Zuflucht des späteren Königs.",
    "art": "browser/grota-lokietka.webp",
    "artAlt": "Ein steiniger Weg führt durch Herbstlaub zum Eingang der Höhle."
  },
  {
    "id": "karczma-rzym",
    "name": "Karczma „Rzym”",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Ein Vertrag weckt das Wirtshaus. Ein einzelner hörbarer Gast seiner Seite zählt dann doppelt.",
    "lore": "Der Name über der Wirtshaustür erfüllt die Klausel im Vertrag.",
    "art": null
  },
  {
    "id": "wieza-mariacka",
    "name": "Wieża mariacka",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Ein verstummter Blick-Gegner oder der abgebrochene Ruf weckt den Turm. Dann zählt je Seite höchstens eine Stimme.",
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
  }
];
