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
    "art": "browser/hejnalista.webp",
    "artAlt": "Ein Trompeter bläst den Hejnał aus dem Marienturm über Krakau."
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
    "art": "browser/switezianka.webp",
    "artAlt": "Świtezianka steht im Mondlicht am Ufer der Świteź. Ihr Kleid spiegelt sich im Wasser."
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
    "art": "browser/cyrograf.webp",
    "artAlt": "Ein versiegeltes Pergament liegt bei Feder und Tintenfass in einer mondhellen Stube."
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
    "art": "browser/karczma-rzym.webp",
    "artAlt": "Zwei Gestalten betreten ein belebtes Wirtshaus mit Holzbalken und warmem Laternenlicht."
  },
  {
    "id": "wieza-mariacka",
    "name": "Wieża mariacka",
    "collection": "Kraków i okolice",
    "type": "Ort",
    "effect": "Wendet sich, wenn hier der Ruf abbricht oder ein Basiliskenblick eine Figur verstummen lässt. Auf der Sagenseite zählt jede Seite höchstens eine Stimme.",
    "lore": "Über dem Krakauer Rynek trägt der Wind den Ruf des Trompeters.",
    "art": "browser/wieza-mariacka.webp",
    "artAlt": "Die beiden Türme der Marienkirche stehen über dem Krakauer Hauptmarkt."
  },
  {
    "id": "szewczyk-skuba",
    "name": "Szewczyk Skuba",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Ausspielen darfst du eine sichtbare, ungesicherte gegnerische Figur von Skubas Ort an einen anderen Ort mit freiem Zuzug locken. Der Ausgang muss frei sein.",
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
    "art": "browser/piwnica-bazyliszka.webp",
    "artAlt": "Ein Basilisk lauert im gemauerten Keller hinter einer Kerze."
  },
  {
    "id": "lochy-palacu-ostrogskich",
    "name": "Lochy pałacu Ostrogskich",
    "collection": "Warszawa i Urzecze",
    "type": "Ort",
    "effect": "Wendet sich, wenn hörbare Figuren von mindestens zwei Seiten hier stehen. Auf der Sagenseite erhält jede Seite mit mindestens zwei hörbaren Figuren hier eine zusätzliche Stimme.",
    "lore": "Die Sage von der goldenen Ente führt in Gewölbe unter dem Ostrogski-Palast.",
    "art": "browser/lochy-palacu-ostrogskich.webp",
    "artAlt": "Eine goldene Ente schwimmt durch überflutete Gewölbe."
  },
  {
    "id": "brzeg-wisly",
    "name": "Brzeg Wisły",
    "collection": "Warszawa i Urzecze",
    "type": "Ort",
    "effect": "Wendet sich, sobald eine Figur hierher bewegt wird. Auf der Sagenseite zählen nur hörbare Figuren, die seit ihrem Ausspielen hier stehen.",
    "lore": "Die Warschauer Meerjungfrau ist mit der Weichsel verbunden.",
    "art": "browser/brzeg-wisly.webp",
    "artAlt": "Ein Ruderboot am Weichselufer, mit Warszawa auf der anderen Flussseite."
  },
  {
    "id": "lajkonik",
    "name": "Lajkonik",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt erhält Lajkonik +1 Stimme für diese Runde, wenn deine Seite hier noch keine Figur hat.",
    "lore": "Der Reiter mit dem Steckenpferd zieht in einem Krakauer Stadtbrauch durch Zwierzyniec.",
    "art": "browser/lajkonik.webp",
    "artAlt": "Lajkonik tanzt mit seinem geschmückten Pferdekostüm auf dem Krakauer Marktplatz."
  },
  {
    "id": "jadwiga",
    "name": "Jadwiga",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du das Verstummen einer eigenen Figur hier aufheben.",
    "lore": "Die Krakauer Fußspursage erzählt, wie die Königin einem Steinmetz half.",
    "art": "browser/jadwiga.webp",
    "artAlt": "Königin Jadwiga trägt Krone und Schleier unter gotischen Bögen."
  },
  {
    "id": "wawrzus",
    "name": "Wawrzuś",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt ziehst du eine Karte, wenn hier schon eine andere hörbare Figur deiner Seite steht.",
    "lore": "Der Schnitzerjunge aus der Geschichte um den gelben Schuh.",
    "art": "browser/wawrzus.webp",
    "artAlt": "Ein junger Schnitzer hält in seiner Werkstatt einen kleinen goldenen Schuh hoch."
  },
  {
    "id": "rekawka",
    "name": "Rękawka",
    "collection": "Kraków i okolice",
    "type": "Fertigkeit",
    "effect": "Eine eigene Figur erhält +1 Stimme für diese Runde. Ist sie verborgen, ziehst du außerdem eine Karte.",
    "lore": "Das Krakauer Frühlingsfest am Kopiec Krakusa.",
    "art": "browser/rekawka.webp",
    "artAlt": "Ein Kind greift am Wiesenhang nach einem Apfel. Dahinter feiern Menschen auf dem Hügel."
  },
  {
    "id": "dzwon-zygmunt",
    "name": "Dzwon Zygmunt",
    "collection": "Kraków i okolice",
    "type": "Fertigkeit",
    "effect": "Wähle eine eigene Figur. Ihr Ort ist bis Rundenende für Abreisen gesperrt. Ziehe eine Karte.",
    "lore": "Die große Glocke der Wawelkathedrale.",
    "art": "browser/dzwon-zygmunt.webp",
    "artAlt": "Eine große Bronzeglocke hängt zwischen Holzbalken. Daneben hängt das Zugseil."
  },
  {
    "id": "czart-z-karczmy",
    "name": "Czart z karczmy",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Optional beim Eintritt: Decke die oberste Karte deines Stapels auf und ziehe sie. Bei einer Fertigkeit erhält der Czart +2 Stimmen für diese Runde. Bei einer anderen Karte verstummt er.",
    "lore": "Der Teufel nutzt im Wirtshaus den Wortlaut von Twardowskis Pakt.",
    "art": "browser/czart-z-karczmy.webp",
    "artAlt": "Ein gehörnter Mann lehnt bei Kerzenlicht über einem Schanktisch."
  },
  {
    "id": "wars",
    "name": "Wars",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du eine andere eigene Figur von hier an einen anderen Ort bewegen, falls der Ausgang frei ist.",
    "lore": "Wars gehört mit Sawa zu den Gründungsfiguren der Warschauer Namenssage.",
    "art": "browser/wars.webp",
    "artAlt": "Ein Fischer zieht im Kahn ein Netz aus der Weichsel."
  },
  {
    "id": "sawa",
    "name": "Sawa",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du eine andere eigene Figur am selben Ort verbergen.",
    "lore": "Sawa gehört zu den Varianten der Erzählung über den Namen Warszawa.",
    "art": "browser/sawa.webp",
    "artAlt": "Sawa bindet ein Tuch an einen Pfosten ihrer Hütte an der Weichsel."
  },
  {
    "id": "straznik-krzywego-kola",
    "name": "Strażnik z Krzywego Koła",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Beim Eintritt endet Verbergen bei allen gegnerischen Figuren an diesem Ort.",
    "lore": "Ein Wächter an der Gasse des Basilisken. Eigene Figur aus dem Schauplatz der Sage entwickelt.",
    "art": "browser/straznik-krzywego-kola.webp",
    "artAlt": "Ein Wächter in rotem Mantel trägt eine Laterne durch eine nächtliche Warschauer Gasse."
  },
  {
    "id": "tarcza-syrenki",
    "name": "Tarcza Syrenki",
    "collection": "Warszawa i Urzecze",
    "type": "Gegenstand",
    "effect": "Hebe das Verstummen einer eigenen Figur auf. Sie erhält +1 Stimme für diese Runde.",
    "lore": "Schild der Warschauer Meerjungfrau.",
    "art": "browser/tarcza-syrenki.webp",
    "artAlt": "Ein bronzener Rundschild mit Schuppenmuster lehnt am steinigen Weichselufer."
  },
  {
    "id": "grosz-zlotej-kaczki",
    "name": "Grosz Złotej Kaczki",
    "collection": "Warszawa i Urzecze",
    "type": "Fertigkeit",
    "effect": "Wähle eine eigene Figur und ziehe eine Karte. Wenn sie die einzige Figur deiner Seite am Ort ist, erhält sie +1 Stimme für diese Runde.",
    "lore": "Eine Münze aus dem Schatz der Goldenen Ente.",
    "art": "browser/grosz-zlotej-kaczki.webp",
    "artAlt": "Goldmünze mit Entenmotiv über einem dunklen Wasserbecken."
  },
  {
    "id": "nurt-wisly",
    "name": "Nurt Wisły",
    "collection": "Warszawa i Urzecze",
    "type": "Fertigkeit",
    "effect": "Bewege eine eigene Figur bei freiem Ausgang an einen anderen Ort. Sie erhält +1 Stimme für diese Runde.",
    "lore": "Die Strömung der Weichsel als Motiv aus Syrenkas Welt.",
    "art": "browser/nurt-wisly.webp",
    "artAlt": "Die Weichsel strömt zwischen Felsen hindurch."
  },
  {
    "id": "smok-wawelski",
    "name": "Smok Wawelski",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Beim Eintritt darfst du eine sichtbare gegnerische Figur von hier an einen leeren, für Bewegung offenen Ort vertreiben. Ihr Ausgang muss frei sein.",
    "lore": "Der Drache der Krakauer Sage haust in der Smocza Jama am Wawel.",
    "art": "browser/smok-wawelski.webp",
    "artAlt": "Ein Drache beugt sich vor seiner Höhle am Wawel zu einem ausgestopften Schaf."
  },
  {
    "id": "klucz-florianski",
    "name": "Klucz Bramy Floriańskiej",
    "collection": "Kraków i okolice",
    "type": "Gegenstand",
    "effect": "Wähle eine eigene Figur. Zu ihrem Ort kann bis Rundenende niemand hinziehen. Direktes Ausspielen bleibt möglich. Ziehe eine Karte.",
    "lore": "Der Schlüssel ist eine Spieldeutung des Krakauer Florianstors.",
    "art": "browser/klucz-florianski.webp",
    "artAlt": "Eiserner Schlüssel auf einer Ledertasche vor dem Florianstor"
  },
  {
    "id": "stopka-jadwigi",
    "name": "Stopka królowej Jadwigi",
    "collection": "Kraków i okolice",
    "type": "Fertigkeit",
    "effect": "Wähle eine eigene Figur. Hebe ihr Verstummen auf. War sie bereits hörbar, schützt du sie stattdessen vor dem nächsten Basiliskenblick. Ziehe eine Karte.",
    "lore": "Der Krakauer Fußspursage nach half Jadwiga einem Steinmetz.",
    "art": "browser/stopka-jadwigi.webp",
    "artAlt": "Ein Fußabdruck im hellen Stein. Daneben liegen Hammer und Meißel."
  },
  {
    "id": "uczen-twardowskiego",
    "name": "Uczeń Twardowskiego",
    "collection": "Kraków i okolice",
    "type": "Figur",
    "effect": "Option in Runde 1 oder 2, einmal je Spieler und Runde: Setze eine sichtbare Wette auf diesen Ort. Bei alleinigem Ortsgewinn zieht dein Sitz nächste Runde eine Karte mehr, sonst eine weniger.",
    "lore": "Ein erfundener Lehrling erprobt den Wortlaut eines Pakts aus Twardowskis Sagenkreis.",
    "art": "browser/uczen-twardowskiego.webp",
    "artAlt": "Twardowskis Lehrling legt bei Kerzenlicht eine Münze auf eine Stadtkarte."
  },
  {
    "id": "kamien-krzywego-kola",
    "name": "Kamień z Krzywego Koła",
    "collection": "Warszawa i Urzecze",
    "type": "Gegenstand",
    "effect": "Eine eigene Figur kann diese Runde nicht durch Gegner bewegt werden. Sie darf selbst reisen. Ziehe eine Karte.",
    "lore": "Der Stein ist ein Spielmotiv aus der Warschauer Altstadt, am Schauplatz der Basiliskensage.",
    "art": "browser/kamien-krzywego-kola.webp",
    "artAlt": "Großer Pflasterstein mit heller Ader in einer Warschauer Altstadtgasse"
  },
  {
    "id": "wioslo-flisaka",
    "name": "Wiosło flisaka",
    "collection": "Warszawa i Urzecze",
    "type": "Fertigkeit",
    "effect": "Bewege eine eigene Figur auch bei gesperrtem Ausgang zu einem für Bewegung offenen Ort.",
    "lore": "Ein Ruder aus der Welt der Warschauer Weichselüberlieferungen.",
    "art": "browser/wioslo-flisaka.webp",
    "artAlt": "Hölzernes Floßruder an der Weichsel, daneben eine Ente"
  },
  {
    "id": "umowa-z-rybakiem",
    "name": "Umowa z rybakiem",
    "collection": "Warszawa i Urzecze",
    "type": "Fertigkeit",
    "effect": "Wähle eine eigene Figur und ziehe eine Karte. Bei geteilter Führung an ihrem Ort darfst du sie zusätzlich an einen anderen Ort bewegen, wenn der Weg frei ist.",
    "lore": "Ein erfundenes Abkommen am Fluss, angeregt durch die Warschauer Meerjungfrau und die Fischer in ihrer Sage.",
    "art": "browser/umowa-z-rybakiem.webp",
    "artAlt": "Zwei Männer beugen sich nachts an der Weichsel über eine Vereinbarung auf einem Fass."
  },
  {
    "id": "kramarz-z-rynku",
    "name": "Kramarz z Rynku",
    "collection": "Warszawa i Urzecze",
    "type": "Figur",
    "effect": "Wenn deine Seite nach seinem Eintritt an diesem Ort gleichauf an der Spitze liegt, ziehe eine Karte.",
    "lore": "Ein fiktiver Händler auf dem Warschauer Altstadtmarkt.",
    "art": "browser/kramarz-z-rynku.webp",
    "artAlt": "Ein Händler sitzt mit einer Balkenwaage unter seinem gestreiften Marktstand."
  }
];
