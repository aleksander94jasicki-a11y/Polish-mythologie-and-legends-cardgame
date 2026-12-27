# Podania · MAP-Elites gegen legale Zufallssuche

**MAP-Elites lieferte in diesem Versuch keinen belastbaren Vorteil.** Im unabhängigen Holdout fand es im Mittel **0,9 viable Nischen pro Lauf**, die Zufallssuche **0,8**. Der Unterschied von **+0,1** liegt unter der vorher festgelegten Schwelle von **+0,5** und das gepaarte 95-%-Band reicht von **−0,7 bis +0,9 Nischen**. Die Zufallssuche besetzte im Mittel **5,1 von sechs** Nischen, MAP-Elites **4,4**. Das Ergebnis belegt weder Gleichwertigkeit noch eine generelle Überlegenheit einer Methode.

## Versuchsplan und Verfahren

**Zehn unabhängige Suchläufe je Methode**, paarweise mit derselben Startpopulation und denselben Bewertungsbedingungen. Jeder Lauf bewertete **80 verschiedene legale Decks**. Auf die acht gemeinsamen Startdecks folgten neun Chargen mit je acht Kandidaten. Alle Decks stammen aus der v56-Werkstatt mit fairen v55-Agenten und ursprünglicher Initiative. Es gelten 15 unterschiedliche Spielkarten, drei unterschiedliche Orte, drei Aktionen, höchstens zwei direkt ausgespielte Figuren pro Runde und der Tiebreaker aus. Beide Suchen verwenden denselben editorfähigen Kartenpool und beschränken sich für dieses Experiment auf 6–12 Figuren. Beide kanonisieren die Reihenfolge der Deck- und Orts-IDs und bewerten die gleiche Liste im gleichen Kontext daher identisch.

Die sechs Nischen kreuzen zwei Figurenbereiche (6–8 oder 9–12) mit null, einem oder mindestens zwei vollständigen Kartenpaketen aus der vorhandenen [Kombolandkarte](2026-12-27-combo-map.md). Alternativen wie Sawa oder Wars zählen nach der dortigen Slotdefinition. Das misst Kartenverfügbarkeit im Deck. Es misst weder eine tatsächliche Ausführung noch die Qualität einer Kombination im Spiel.

- **MAP-Elites:** Ab Charge zwei wird aus den belegten Archivzellen gleichverteilt ein Elterndeck gezogen. Die Mutationen ersetzen eine Karte (50 %), zwei Karten (25 %) oder einen Ort (25 %). Zehn Prozent der Vorschläge sind neue unabhängige Ziehungen. Die Eltern jeder Charge stammen aus dem Archiv am Beginn der Charge.
- **Zufallssuche:** Dieselbe Startverteilung liefert unabhängig auch alle weiteren Vorschläge. Sie mischt acht thematische Anker mit zwei bis vier Kartentauschen (70 %), fünf bis acht Tauschen (20 %) und einer freien Ziehung aus dem vollständigen gemeinsamen Raum (10 %). Ausgehend von einem Anker wird zudem in 35 % der Fälle ein Ort gewechselt. Kandidaten werden bei Ungültigkeit oder Duplikat im selben Lauf verworfen.
- **Gleiche Archivregel:** Jede Nische behält die höchste Trainingsfitness. Diese ist 75 % mittlere Punktquote und 25 % Punktquote gegen den schlechteren der zwei Gegner. Remis zählen als halber Punkt, bei gleicher Fitness entscheidet die kanonische Kennung. Alle Kandidaten spielten acht Trainingspartien gegen **Bewegliche Front** und **Versteck und Schutz**, mit je einem festen gespiegelten Seedpaar pro Policy und Gegner. Ein globaler Sieger wurde nicht vorgegeben.
- **Unabhängige Prüfung:** Vor der Auswertung wurden alle 95 belegten Laufzellen eingefroren. Die 93 verschiedenen darin enthaltenen Decks spielten gegen **Kontrolle · Test 5** und **1670 · Handel und Spuk**. Je Gegner gab es **20 frische unabhängige Seedblöcke**, je Block beide fairen Botstile und gespiegelte Starts. Das sind **160 Holdout-Partien pro unterschiedlicher Elite**. Kein Deck wurde nach dem Holdout umgebaut oder aussortiert. Eine Elite galt im Holdout ab 45 % mittlerer Punktquote und mindestens 35 % gegen ihren schlechteren Gegner als viable.

Vergleichswert ist die Differenz MAP-Elites minus Zufallssuche. Die deskriptiven 95-%-Bänder nutzen 4.000 Bootstrap-Ziehungen der gepaarten Suchläufe sowie der innerhalb jedes Holdout-Gegners gepaarten Seedblöcke. Die beiden Policies und Starts bleiben dabei gepaart. Das zusätzliche Laufpaar-Band hält die Gegnerziehungen fest. Die Schwelle für einen Vorteil betrug mindestens +0,5 viable Nischen je Lauf mit positivem unteren Band und höchstens 2,5 Prozentpunkten Nachteil in direkt vergleichbaren Zellen. [Forschungsprotokoll v2](PROTOCOL.md)

## Archivwachstum im Training

Der Trainings-QD-Wert summiert die Trainingsfitness aller belegten Zellen. Er unterscheidet sich vom unten ausgewiesenen Holdout-QD-Wert, der nur viable Eliten zählt.

| Verschiedene Decks je Lauf | Nischen MAP | Nischen Zufall | QD MAP | QD Zufall |
| ---: | ---: | ---: | ---: | ---: |
| 8 | 3,2 | 3,2 | 1,26 | 1,26 |
| 24 | 3,5 | 4,3 | 1,67 | 1,93 |
| 48 | 4,2 | 5,0 | 2,19 | 2,43 |
| 80 | 4,4 | 5,1 | 2,54 | 2,63 |

## Unabhängiger Holdout

| Maß | MAP-Elites | Zufall | Differenz [95-%-Band] |
| --- | ---: | ---: | ---: |
| Besetzte Zellen je Lauf | 4,4 | 5,1 | -0,7 [-1,5 bis 0,0] |
| Viable Zellen je Lauf | 0,9 | 0,8 | 0,1 [-0,7 bis 0,9] |
| Viabler QD-Wert je Lauf | 0,473 | 0,411 | 0,062 [-0,340 bis 0,474] |
| Punktquote aller Eliten | 30,7% | 30,9% | -0,2 [-6,0 bis 6,3] |
| Mittlere Punktquote gegen je den schlechtesten Gegner | 26,8% | 26,7% | 0,0 [-6,0 bis 6,6] |
| Schwächste Elite je Lauf, gegen ihren schlechtesten Gegner | 16,2% | 14,3% | 1,9 [-4,3 bis 10,7] |
| Punktquote bei beidseitig besetzter Zelle | – | – | -1,5 [-6,8 bis 3,9] |

Bei den 43 direkt vergleichbaren Nischen innerhalb desselben Laufpaars lag MAP-Elites im Mittel **1,5 Prozentpunkte niedriger**. Über sämtliche Eliten lagen die mittleren Punktquoten je Policy nah beieinander. Normal: **31,3 %** gegenüber **31,3 %**. Taktik: **30,0 %** gegenüber **30,5 %**. Der jeweils schlechteste Gegner blieb für beide Methoden deutlich unter 30 % im Mittel.

| Nische | Belegte Läufe MAP | Belegte Läufe Zufall | Viable MAP | Viable Zufall | Punktquote MAP/Zufall % |
| --- | ---: | ---: | ---: | ---: | ---: |
| 6–8 Figuren, 0 Pakete | 9/10 | 10/10 | 1 | 0 | 23,6/26,5 |
| 6–8 Figuren, 1 Pakete | 7/10 | 9/10 | 1 | 1 | 26,3/27,7 |
| 6–8 Figuren, ≥2 Pakete | 2/10 | 2/10 | 0 | 0 | 18,9/16,7 |
| 9–12 Figuren, 0 Pakete | 10/10 | 10/10 | 3 | 4 | 42,8/45,2 |
| 9–12 Figuren, 1 Pakete | 10/10 | 10/10 | 4 | 3 | 36,8/36,5 |
| 9–12 Figuren, ≥2 Pakete | 6/10 | 10/10 | 0 | 0 | 19,7/21,3 |

Keine Elite mit mindestens zwei vollständigen Kartenpaketen erfüllte die Viabilitätsschwelle. Das gilt für die zwei festen Gegner und die beobachteten Agenten. Es erklärt für sich allein nicht, ob eine Kombination schwach, selten verfügbar oder für die Bots zu schwierig ist. **Vier der neun** viablen MAP-Elites-Zellen kamen aus einem einzigen Lauf. Die Laufvarianz und die starke Gegnerauswahl begrenzen die Übertragbarkeit.

## Kosten, Wiederanlauf und Verifikation

Der vorherige v56-Lauf diente zur Zeitkalibrierung (3.840 Partien in 55,2 s mit vier Arbeitern). Die eigentliche Suche benötigte **12.144** neue Trainingsspiele, der Holdout **14.880** neue Spiele. Insgesamt **27.024 neue Partien**, **164,3 Sekunden Wandzeit** und **1273 CPU-Sekunden**. Die Wiederverwendung innerhalb des Versuchs sparte **82 Trainingspanels** und **zwei Holdout-Panels**. Historische Partien wurden nicht eingerechnet. Der Warmtest las alle 1.600 Trainingsanforderungen und alle 95 Holdout-Anforderungen aus dem gleichen Cache. Er reproduzierte beide Archive ohne neue Partie. Deck- und Kandidatenschlüssel bleiben im privaten Arbeitsbereich.

Vor dem Hauptlauf wurden 208 Deckcode-Rundläufe gegen den echten Editor-Decoder, 100 Mutationen und ein vollständiger Standardvergleich der Engine mit den fairen Referenzbots geprüft. Alle Simulationsspiele prüften Aktionslimit, Figurengrenze und legalen Abschluss. In der unveränderten Werkstatt-Browservorschau wurde eine 15er-Vorlage exportiert, aus leerem Entwurf erneut importiert, gespeichert und im Botduell mit bestätigtem Zug und sichtbarer Antwort verwendet. Der Browserlauf prüft den Spielereinstieg. Suche und Holdout liefen im privaten Testprogramm. Keine Prüfung in der Live-Werkstatt und kein Spielupdate.

**Entscheidung:** Die getestete MAP-Elites-Konfiguration löst die gemessene Aufgabe nicht besser als die einfache Zufallssuche. Damit besteht kein Grund, sie für Podania zu übernehmen oder das gleiche Experiment mit zusätzlichen Seeds zu wiederholen. Eine andere Zielaufgabe, etwa eine anhand tatsächlich ausgeführter Strategien definierte Nische oder eine gezielte Mutationsregel, wäre eine neue Hypothese und müsste separat geprüft werden. [Aggregierte Ergebnisse, gepaarte Laufdaten und Seeddefinitionen](2026-12-27-map-elites.json)
