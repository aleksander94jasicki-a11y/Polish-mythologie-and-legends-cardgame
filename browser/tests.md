# Browserfassung · Spieltest vor den Regionalstartern

Die aktuellen Ergebnisse und Regeltexte stehen unter [Grundspiel 0.3](starter-v0.3.md).

Die [Spieldatei](../index.html) enthält Regelkern und Oberfläche. Herunterladen und in einem Browser öffnen. Ohne Build oder Abhängigkeiten. Zum Wiederholen der Simulation im Repository `node browser/playtest.cjs` ausführen. Das Tischspiel bleibt unter [prototyp](../prototyp/regeln.md).

## Was anders spielt

Zwei gemischte Zehnerdecks enthalten je dieselben acht Motive. Sitz 1 verdoppelt Łokietek und Twardowski, Sitz 2 Basilisk und Trompeter. Weitere Sitze wechseln entsprechend ab. Łokietek verbirgt sich selbst. Twardowski zieht beim Vertrag eine Karte, Cyrograf zwei, jeweils soweit der Stapel reicht. Der Hejnalista sperrt den Weg beim Eintritt. Der Spiegel heilt, reflektiert und kann die Figur sofort bewegen. Die allgemeine Aktion „Sage erzählen“ wendet jeden selbst besetzten Ort. Spezialisten sparen dafür in ihrer Szene einen ganzen Zug. Skuba und Tajne przejście sind in dieser Auswahl ausgesetzt. Die vollen Dreier- und Teamregeln stehen im Spiel. Öffentliche Ortswertungen erscheinen im Partieprotokoll.

## Vorher und nachher

Je 200 vollständige Botduelle pro Regelstand, Seeds 1–100 mit beiden Startpositionen. Beide Bots bewerten unmittelbare Mehrheiten, stimmenarme Orte, Handreserve und Figuren. Bei ähnlich guten Zügen streut ein gesetzter Zufallsgenerator ihre Wahl. Sie planen nicht mehrere Züge voraus.

| Zugfolge | Start gewinnt | Zweiter gewinnt | Remis |
|---|---:|---:|---:|
| Alle drei Runden abwechselnd | 36 (18 %) | 80 (40 %) | 84 (42 %) |
| Schlussrunde A–B–B–A | 50 (25 %) | 56 (28 %) | 94 (47 %) |

Starterdeck A und B gewinnen nach der Änderung je 53 Partien. Acht der 2.400 Einzelaktionen waren Pässe. Bei gleicher Botstärke ist die Remisquote hoch. Die 100 Seeds dienten auch der Auswahl der Zugfolge. Ein unabhängiger Test mit Menschen steht aus.

Weitere 100 vollständige Duelle, Seeds 101–200: Ein Bot wählt in 35 % seiner Züge zufällig aus allen legalen Aktionen, der andere bewertet jeden Zug. Bewertender Bot 71 Siege, gemischter Bot 10, geteilt 19. Hier beginnt der gemischte Bot jedes Mal. Diese Zahlen trennen Sitz- und Strategieeffekt nicht.

## Entscheidungen und Konflikte

- Spiegeltest: Twardowski verlässt die Höhle per Spiegel und steht im Wirtshaus. Der spätere Basiliskenblick verstummt am eigenen Urheber. Schon der Ortswechsel war ohne Basilisk nutzbar.
- Alle drei Orte lassen sich mit Świtezianka und einer Erzählaktion wenden. Łokietek schafft die Höhle allein in einem Zug. Świtezianka kann den verborgenen Herrscher aber danach ins Wirtshaus rufen: Dort verliert er seine doppelte Höhlenstimme. Ein Vertrag durch Cyrograf funktioniert am neuen Ort sammlungsübergreifend.
- Leerlauf: Cyrograf abseits des Wirtshauses bei leerem Stapel kostet einen Zug ohne Ertrag. Der Bot kann außerdem ohne konkrete Bedrohung nur kurzfristig bewerten, ob sich ein Spiegel lohnt.

## Bedienungstest

Die eigenständige HTML-Datei in Chromium mit 390 × 844 Pixeln geöffnet, echte Steuerelemente benutzt und Zielaktionen per Enter bestätigt. Je eine vollständige Partie: Botduell Seed 3266529612 (0–4), lokal zu zweit 421351066 (0–2), zu dritt 358670675 (0–1–1), Team 286580460 (3–0). Alle vier erreichten das Partieende, ohne JavaScript-Fehler oder horizontalen Seitenüberlauf. Das ist ein lokaler Browsertest. Safari, physische Touchgeräte und menschlicher Spielspaß sind offen.

Sagenvorlagen: [Höhle bei Ojców](https://visitmalopolska.pl/pl/obiekt/-/poi/jaskinia-lokietka-ojcowski-park-narodowy-), [Warschauer Stadtlegenden](https://muzeumwarszawy.pl/edukacja-online/legendy/), [Mickiewiczs Pani Twardowska](https://wolnelektury.pl/katalog/lektura/ballady-i-romanse-pani-twardowska/).


## Skubas Köder und englische Anzeige

Skuba kann beim Ausspielen eine sichtbare, ungesicherte gegnerische Figur von seinem Ort weglocken. Ausgang und Zuzug am gewählten Ziel müssen frei sein. Das Ausspielen mit Köder kostet wie die Variante ohne Köder eine Aktion. Die Schafattrappe bleibt in der optionalen Drachenhort-Regel verfügbar. Laufende Online-Räume behalten die bei ihrer Erstellung festgelegte Regelversion. Die englische Anzeige lokalisiert Namen und Kartentexte. Deckcodes verwenden weiterhin die stabilen Karten-IDs.

## Drei Aktionen und bestätigte Runden

Neue Partien geben jedem Sitz drei Aktionen pro Runde. Wer passt, verbraucht eine Aktion. Zu Beginn der Folgerunde zieht jeder Sitz bis zu drei Karten aus dem vorhandenen Stapel, plus oder minus die bisherigen Karteneffekte. Startdecks und Deckcodes behalten ihre Größe. Die Wertung erfolgt nach der letzten Aktion. Brett und Ergebnis bleiben bis zur Bestätigung sichtbar. Im Botduell bestätigt die menschliche Person. Im Online-Duell bestätigt der letzte aktive Sitz. Laufende ältere Räume behalten ihre zwei Aktionen und ihren bisherigen Rundenübergang.

Das Kartenbuch bietet Typ-, Sammlungs- und Merkmalsfilter. Beispiel für eine Verwandlung: Die Goldene Ente zählt als Sagenwesen gemäß der gezeigten Gestalt. Lajkonik zählt als Mensch, weil der Brauch eine verkleidete Person zeigt. Twardowski bleibt als Sagengestalt ein Mensch.

## Regelversion 4 im Teststand

- Hejnalista setzt neue Karteneffekte und die Wirkung der Sagenseiten an allen Orten bis einschließlich Wertung aus. Ausgeführte Aktionen und bereits gesetzte Zustände bleiben stehen. Figuren können sich mit regulären Aktionen weiter bewegen.
- Der Handspiegel erlaubt optional Reise auf einen benachbarten Platz mit freiem Ausgang und Zuzug. Er löst Blick-Verstummen. Wird die sichtbare, hörbare Quelle noch von der Gegenseite kontrolliert, verstummt sie. Der Nebel am Weichselufer wirkt nur am Ort. Der Turm behält bei Aktivierung die zuletzt angekommene Figur.
- Beim Drachen greift der Eintrittseffekt des Neuankömmlings vor der Flucht. Schon versteckte Neuankömmlinge bleiben. Bei einer aktiven Räumung können auch eigene und verborgene Figuren fliehen. Die Zufallswahl ist durch den Partie-Seed reproduzierbar. Bei gesperrtem Ausgang oder ohne freies Ziel kehrt die Figur zur Hand ihres Besitzers zurück. Erzwungene Bewegung löst keine Endlosschleife aus.
- Der Schatz in den Ostrogski-Gewölben ist eine Aktion je Sitz und Partie. Markierte Schatzkarten werden vorrangig ausgegeben, wenn dieselbe Karten-ID unmarkiert ebenfalls auf der Hand liegt. Beim Rundenabschluss verfallen ungespielte markierte Exemplare. Die unmarkierte Alternative lässt jeden Sitz eine Karte ziehen.
- Die Farnblüte reserviert genau eine Aktion. Erst nach dem bindenden Ausspielen erhält der aktive Sitz die private Auswahl. Anschließend wird dieselbe Aktion abgeschlossen. Skuba, Twardowski und Lutek sind Menschen. Die Goldene Ente gilt in der gezeigten Gestalt als Sagenwesen. Lutek teilt im Mehrspielermodus mit allen Sitzen.
- Kramarz z Rynku, Strażnik z Krzywego Koła und Uczeń Twardowskiego stehen im Kartenarchiv. Alte Deckcodes, gespeicherte Decks und Karten-IDs bleiben gültig. Rezepte verwenden aktive Alternativen. Kraków und Warszawa behalten ihre Starter.
- Zwei optionale Rezepte enthalten die vier neuen Motive. Twardowski na Księżycu hat einen typografischen Platzhalter. Die drei anderen neuen Motive nutzen die freigegebenen Illustrationen. Das Lied nutzt die Fassung mit dem entschlossenen Reiter.

### Quellen für die Textfassungen

- Lutek und die verwandelte Prinzessin. [Muzeum Warszawy](https://muzeumwarszawy.pl/wp-content/uploads/2020/04/Zlota-Kaczka-legenda.pdf)
- Warschauer Basiliskenüberlieferung. [Muzeum Warszawy](https://muzeumwarszawy.pl/edukacja-online/legendy/)
- Twardowski auf dem Mond und der Pakt im Gasthaus. [Hejże Kraków](https://www.hejze.krakow.pl/historia.html?id=twardowski), [Mickiewicz bei Wolne Lektury](https://wolnelektury.pl/katalog/lektura/ballady-i-romanse-pani-twardowska/)
- Die Farnblüte als Johannisnachtmärchen. [Kraszewski bei Wolne Lektury](https://wolnelektury.pl/katalog/lektura/kwiat-paproci.html)
- Die Krakauer Turmüberlieferung und das Netz von Ojców. [Stadt Kraków](https://www.krakow.pl/instcbi/72182/inst/16423/1803/Hejnal.html), [Visit Małopolska](https://visitmalopolska.pl/pl/obiekt/-/poi/jaskinia-lokietka-ojcowski-park-narodowy-)
- Das polnisch-ukrainische Lied. [Balandina und Bolotnikova](https://czasopisma.uwm.edu.pl/index.php/pw/article/view/5983)

### Bot-Vergleich

Reproduzierbar mit `node browser/sagen.test.cjs --compare`. Pro Paarung wurden 24 Seeds mit beiden Startreihenfolgen und gespiegelten Sitzplätzen gespielt, insgesamt 96 Partien. Die Reihenfolge lautet Siege Deck 1, Siege Deck 2, Remis.

| Paarung | Erster Entwurf | Überarbeitete Testdecks |
| --- | --- | --- |
| Mond und Drachenfeuer gegen Luteks Weg | 87 / 0 / 9 | 36 / 29 / 31 |
| Mond und Drachenfeuer gegen Starter Warszawa | 70 / 7 / 19 | 39 / 18 / 39 |
| Luteks Weg gegen Starter Kraków | 4 / 69 / 23 | 29 / 35 / 32 |

In einem getrennten Vergleich von Schutz gegen Aufbruch stiegen die Rękawka-Ausspiele von 67 auf 70. Das Floßruder wurde 18 statt 19 Mal gespielt. Beide Varianten hatten 34 Remis. Die Zahlen beschreiben die Entscheidungen dieser Bots; Spielspaß und die Stärke am menschlichen Tisch sind offene Testfragen.

## 15-Karten-Format im Review

Regelversion 5 nutzt 15 unterschiedliche Spielkarten pro Sitz und drei getrennte, unterschiedliche Ortskarten. Die Karten-ID darf in mehreren Decks vorkommen. Pro Runde bleiben drei Aktionen und bis zu zwei direkte Figurenausspiele je Sitz. Eine Bewegung oder eine durch einen Effekt erzeugte Figur verbraucht keinen Platz dieses Limits. Die bestehende Farnblüten-Auswahl schließt die bereits begonnene Aktion ab.

Im lokalen Setup sind Decks desselben Formats miteinander spielbar. Vorhandene Speicherstände und `PODANIA1` bleiben im bisherigen Format. `PODANIA2` kennzeichnet neue Singleton-Decks. Die alten Rezepte sind weiterhin auswählbar. Drei Archivkarten bleiben unter „Archivkarten anzeigen“ auffindbar. Der Druckbogen zeigt die aktiven Karten. Das neue Warschau-Deck umfasst 13 regionale Karten sowie Świtezianka und Kwiat paproci.

`node --test browser/einzeldecks.test.cjs` prüft alle lokalen Vorlagen, Deckcodes, die vier Online-Presets und Aktionsgrenzen. Für den lokalen Datenbank-Wechsel zuerst den Baseline-Relay bauen und dann den Test mit `PODANIA_BASELINE_RELAY=/pfad/zur/baseline.mjs node --test online/relay/rotation.test.cjs` starten. Der Test öffnet und spielt einen realen Raum im kompilierten Baseline-Worker, schließt die Datenbank, startet den Kandidaten mit derselben Datei und setzt die Partie mit beiden Sitzungsschlüsseln fort. Das deckt den Quellenwechsel mit lokalem SQLite ab. Eine Freigabe auf dem gehosteten Relay braucht zusätzlich die Staging-Prüfung mit dessen D1-Bindung.
