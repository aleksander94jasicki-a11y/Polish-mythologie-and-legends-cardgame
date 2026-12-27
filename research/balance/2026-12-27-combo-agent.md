# Begrenzte Mehrzug-Vorschau · Forschungsphase 1

Die Vorschau holte in dieser Stichprobe mehr Matchpunkte. Sie vollendete **keine** der sechs vorab festgelegten Kombos in **480** natürlichen Partien. Die fairen Referenzbots vollendeten **eine** in ihren 480. Der Versuch bestätigt damit keinen kombobewussteren Bot. Für die Untersuchung von Finalinitiative, Remis und Comebacks stehen die zwei fairen Referenzbots bereit. Die neue Policy eignet sich separat als explorative Vergleichsgruppe. [Protokoll v2](PROTOCOL.md) · [Kombolandkarte](2026-12-27-combo-map.md) · [Aggregate als JSON](2026-12-27-combo-agent.json)

## Aufbau

Werkstatt v56 mit der Spielmechanik von v55, Standardregeln 15/3/2, optionale Regeln aus. Je Paarung 24 frische Seedblöcke, beide Startreihenfolgen, physischer Sitz blockweise getauscht. Pro Start treten der jeweilige Referenzbot und die neue Policy mit der gleichen Liste getrennt gegen denselben Gegnerbot an. Das ergibt 48 Partien je Arm und Gegnerpolicy, 960 insgesamt. Gemeinsame Deal- und Startbedingungen und getrennt deterministische Policy-Zufallszahlen je Entscheidung. Nach unterschiedlich verlaufenden Zügen können sich die Zufallsfolgen der Spielregeln auseinanderentwickeln. Historische Partien gingen nicht in die Schätzung ein.

Die Forschungsvariante `combo-beam-1` durchsucht bis zu fünf Startzüge, bis zu zwei eigene Fortsetzungen je Ebenen-Knoten und bis zu drei eigene Aktionen in der laufenden Runde. Sie simuliert legale Antworten in zwei hypothetischen Welten. Die Bewertung berücksichtigt Ruhm, Ortsmehrheiten, Stimmenabstand, Ressourcen und etwas Gewicht auf den ungünstigeren Verlauf. Keine der sechs Kombos ist als Sonderfall in der Auswahl hinterlegt. Die Welten modellieren unbekannte Gegnerkarten durch allgemeine Präsenz- und Störungsannahmen. Die Policy nutzt eigene Hand und bekannte eigene Kartenmenge, öffentliche Brettinformationen und vom Effekt legal angebotene Optionen. Der beobachtbare Zustand ist eine komprimierte Projektion. Gegnerreaktionen, Risikoverteilungen und Folgen über die Rundengrenze werden nur begrenzt erfasst.

## Paarungen

S/R/N aus Sicht des untersuchten Decks. Punktquote mit Sieg = 1, Remis = 0,5. Änderungen in Prozentpunkten, mit deskriptivem 95-%-Bootstrapband über ganze gepaarte Seedblöcke (4.000 Stichproben je Vergleich, ohne Korrektur für Mehrfachvergleiche).

| Deckpaarung | Gegnerpolicy | Referenz S/R/N | Vorschau S/R/N | Änderung [Band] |
| --- | --- | ---: | ---: | ---: |
| Reise / Sattel gegen Kontrolle | Normal | 3/8/37 | 6/14/28 | +12,5 [3,1; 21,9] |
| Reise / Sattel gegen Kontrolle | Taktik | 3/9/36 | 4/10/34 | +3,1 [-5,2; 12,5] |
| Wiederherstellung gegen Schutz | Normal | 5/17/26 | 8/21/19 | +10,4 [0,0; 20,8] |
| Wiederherstellung gegen Schutz | Taktik | 4/15/29 | 5/24/19 | +11,5 [0,0; 24,0] |
| Pakt gegen Mobilität | Normal | 22/11/15 | 29/16/3 | +19,8 [6,3; 33,3] |
| Pakt gegen Mobilität | Taktik | 16/17/15 | 29/12/7 | +21,9 [6,3; 37,5] |
| Augenklappe gegen Kontrolle | Normal | 16/14/18 | 26/12/10 | +18,8 [8,3; 30,2] |
| Augenklappe gegen Kontrolle | Taktik | 11/7/30 | 16/13/19 | +16,7 [7,3; 27,1] |
| Eintracht gegen Schutz | Normal | 8/21/19 | 15/23/10 | +16,7 [4,2; 29,2] |
| Eintracht gegen Schutz | Taktik | 4/19/25 | 8/19/21 | +8,3 [-2,1; 18,8] |

Gegen Normal stieg die Punktquote von **37,3 % auf 52,9 %**, gegen Taktik von **29,8 % auf 42,1 %**. Remis insgesamt **138/480 → 164/480**. Der mittlere Zeitaufwand pro Entscheidung lag bei rund **0,5 ms** (Normal), **3,6 ms** (Taktik) und **30,5 ms** (Vorschau) im Parallelversuch. Der erste Lauf benötigte **54,1 s Wandzeit** und **176,5 CPU-s**. Ein separater Smoke-Test zählt nicht zur Stichprobe. Der Warmtest lieferte **960 Cache-Treffer**, keine neuen Partien und identische Aggregate in rund 0,4 s. Der Cache trennt Engine und Messrevision, Decks, Policies, Seed, Initiative und Sitz.

## Was für die Kombos tatsächlich verfügbar war

Je Zelle Referenz/Vorschau, jeweils 96 Partien pro Kette und Arm über beide Gegnerpolicies. Alle Decklisten enthielten die vorgesehenen Teile. „Gezogen“ heißt irgendwann im selben Match in der Hand gesehen. „Hand/Brett“ zählt Aktionsfenster mit allen Teilen irgendwo in der eigenen Hand oder auf dem Brett. Das garantiert weder den richtigen Ort noch die legale Aktion. „Ort“ zählt angebotene thematische Orte, wenn der Kette ein Ort zugeordnet war. „Konter“ zählt gegnerische Aktionen, nach denen ein unmittelbar legales Abschlussfenster ganz wegfällt. Bei seltenen Gelegenheiten sind Quoten aus einzelnen Ereignissen uninformativ.

| Kette | Alles gezogen | Hand/Brett | Ort | Legale Abschlüsse | Gewählt | Vollendet | Fenster geschlossen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Weles → Sawa oder Wars → Speerorakel | 39/45 | 15/13 | 40/40 | 1/0 | 0/0 | 0/0 | 0/0 |
| Sawa → Trzygłów → Sattel | 24/29 | 11/27 | – | 0/0 | 0/0 | 0/0 | 0/0 |
| Piotrowin → Świtezianka → Wiederherstellung | 72/73 | 106/117 | 60/60 | 0/0 | 0/0 | 0/0 | 0/0 |
| Twardowski → Czart → gegebenenfalls Wiederherstellung | 58/55 | 46/63 | 68/68 | 1/2 | 0/0 | 0/0 | 2/1 |
| Lajkonik → Augenklappe → Rękawka | 19/24 | 15/11 | – | 0/0 | 0/0 | 0/0 | 0/0 |
| Wars → Utopek → Znicz Zgody | 43/50 | 18/18 | 60/60 | 1/0 | 1/0 | 1/0 | 0/0 |

Die einzige Vollendung gelang der fairen Taktikreferenz bei Eintracht. Der sofortige Vorteil bei der Zahl geführter Orte entsprach in diesem Zustand dem besten getesteten legalen Alternativzug. Beide Wagnisfenster der Vorschau wurden ausgelassen. Aus zwei Gelegenheiten lässt sich keine allgemeine Risikoaversion schätzen.

## Erreichbare Entscheidungssituationen

18 unabhängige Zustände außerhalb der Matchseeds. Für jede Kette je eine offene, eine gezielt verteidigte und eine weitere Druck- oder Risikosituation. Alle wurden aus echten 15er-Decks und Startziehungen mit legalen Zügen erreicht. Die gezielte Suche sichtete 47.353 Startziehungen ohne sie als gespielte Partien zu zählen. Die Fallauswahl ist absichtlich selektiv und liefert keine Häufigkeitsschätzung. Jede Referenzfolge wurde mit zwei bis drei verschiedenen unmittelbar plausiblen Alternativen unter derselben gegnerischen Antwortlogik verglichen. Gemessen wurde die Ruhmdifferenz bei Rundenwertung und separat die Differenz geführter Orte. Der Vergleich umfasst die beste getestete Alternative, keine optimale Spieltheorie.

| Kette | Gespielte Referenzfolge gelingt, offen/verteidigt/Druck | Rundenvorsprung im Ruhm gegenüber bester getesteter Alternative | Rang des exakten Aufbauzugs in der Vorschau, offen/verteidigt/Druck |
| --- | ---: | ---: | ---: |
| Weles → Sawa oder Wars → Speerorakel | 1/0/0 | 0/0/0 | –/–/– |
| Piotrowin → Świtezianka → Wiederherstellung | 1/0/1 | 0/-1/0 | –/–/– |
| Twardowski → Czart → gegebenenfalls Wiederherstellung | 1/1/1 | 0/0/-1 | –/–/– |
| Sawa → Trzygłów → Sattel | 1/0/0 | -1/0/0 | 1/1/1 |
| Lajkonik → Augenklappe → Rękawka | 1/0/1 | -1/-1/-1 | –/–/– |
| Wars → Utopek → Znicz Zgody | 1/0/1 | -1/-1/0 | –/–/– |

Die drei autonomen Policies vollendeten in diesen 18 Entscheidungen jeweils 0/18 Zielketten. Die Vorschau und der Taktikbot lagen im Mittel jeweils +0,06 Ruhm über der besten getesteten Alternative mit festem Fortsetzungsschema, Normal bei 0,00. Der manuell gewählte Aufbau war in keinem der Fälle beim Rundenscore besser als die beste getestete Alternative. Das schließt einen späteren Wert von gezogenen Karten oder des aufgebauten Schutzes nicht aus. Der vorab festgelegte Mindestvorteil von 0,25 Ruhm und das Signal einer wiederholt erfolgreicheren Kette wurden verfehlt.

- **Trzygłóws Sattel:** Die Vorschau findet das Verbergen durch Trzygłów und nimmt danach einen normalen Ortswechsel. Das spart in der offenen Situation gegenüber dem Sattel einen Ruhmpunkt. Der Begräbniseber entfernt die Tarnung und damit den Ankerbonus. Der Schlüssel am Ziel kann die Ankunft ganz verhindern.
- **Wiederherstellung:** Piotrowin erhält nach der Wiederherstellung von Świtezianka den Bonus. Hejnalista unterbindet die Sequenz. Der genaue Aufbauzug wird in den drei Fällen vor der Tiefensuche aussortiert, obwohl Świtezianka in anderen Zugvarianten berücksichtigt wird.
- **Pakt:** Ein Fehlwurf lässt Czart verstummen. Wasser kann ihn wieder hörbar machen, braucht aber eine weitere Aktion. In genau diesem Zustand erreicht die sichere Linie mit anschließender Positions- oder Stimmkorrektur einen um eins besseren Rundenwert. Andere Karten- oder Ortslagen können das Wagnis rechtfertigen.
- **Rękawka und Eintracht:** Der Eber verhindert die zusätzliche Karte durch Rękawka nach dem Aufdecken. Basiliskenblick auf Utopek nimmt der Znicz-Kette ihr zweites gültiges Ziel. Die Zusatzkartengewinne oder Stimmen setzten sich in den ausgewählten Situationen am Rundenende nicht gegen jede räumliche Alternative durch.

## Informationsgrenze und Folgeversuch

Sieben gezielte Änderungen an spielerisch identischen Beobachtungen bestanden. Alternative unbekannte Gegnerhand, unbekannter gegnerischer Stapel, eigene Ziehreihenfolge, Identität einer verdeckten Figur, verdeckte Marker und Autoritätsseed änderten weder legale Züge noch den vollständigen Forschungsplan. Gleicher Policy-Seed war reproduzierbar. Verdeckte Gegnerfiguren waren kein legales Ziel. Nach Aufdecken erschien die Identität in der Beobachtung und die legal präsentierte Farnwahl funktionierte. Diese Stichprobe prüft die Informationsgrenze an konkreten Fällen und ist kein Beweis für jeden seltenen Karteneffekt.

Werkstatt-Vorschau über den regulären Einstieg geöffnet. Ein normales Botduell ließ sich starten und der Bot antwortete auf einen bestätigten Zug am Brett. Die neue Policy läuft nur im Forschungsläufer. Der vollständige Forschungsnachweis beruht auf Engine-Partien. Kein neuer Live-Abgleich, keine Spielveröffentlichung.

**Folgephase:** Die fairen Normal- und Taktikreferenzen und der gepaarte Aufbau tragen ein separates faktorielles Sandbox-Experiment zu Finalinitiative, Remis und Comebacks. Für Aussagen über Kombos ist die neue Policy noch unzureichend. In einem eigenen Test müssen Zugvorauswahl und Bewertungsfunktion getrennt geprüft werden, etwa mit unabhängigen Zuständen, in denen eine Kette gegen die beste plausible Alternative tatsächlich einen klaren Wert hat. Die geringere Zahl früher Rückstände im aktuellen Lauf liefert allein keinen belastbaren Comeback-Effekt.
