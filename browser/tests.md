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
