# Podania · Phase A: Handkarten, Aktionen und Figuren

**Vier Aktionen schaffen Platz für mehr Fertigkeiten. Drei direkt spielbare Figuren nehmen einen großen Teil dieses Platzes wieder ein.** Keine Regelkombination hat im frischen Gegnerfeld gleichzeitig Fairness, Remis, Comebacks und Kartenökonomie plausibel verbessert. Die derzeitige Regel **4/3/3/2** bleibt die Referenz. Die Version **5/3/4/2** ist ein interessanter Tempoentwurf, dessen Vorteile bislang nur im Screening geprüft sind.

## Versuch

Die vier Zahlen stehen für **Starthand / Nachzug nach einer gewerteten Runde / Aktionen je Runde / maximal direkt gespielte Figuren**. Alle 16 Ausprägungen wurden mit 15 einzigartigen Spielkarten, drei Ortskarten, drei Runden, v56-Karten und den fairen v55-Policies gespielt. Ruhmwertung und Startinitiative blieben fest. Der gedeckelte Tiebreaker war aus. Die ersten zwei Runden wechseln A/B strikt. Das Finale ist bei drei Aktionen **A–B–A–B–B–A** und bei vier **A–B–A–B–A–B–B–A**. Die Variante fügt vor dem bisherigen Schlussmuster einen A/B-Wechsel ein. Derselbe Finalstarter hat weiterhin den letzten Zug. Nur die tatsächliche Rundenlänge ändert sich.

Im Screening gab es **9.216 Partien** mit sechs vorher festgelegten Paarungen: Pakt und Ortsdruck jeweils gegen Bewegung und Kontrolle, Reise gegen Schutz, Wiederherstellung gegen 1670. Im Holdout wurden **1.920 Partien** mit neuen Paarungen und frischen Seeds gespielt: Pakt gegen Position, Kraków gegen Position, Eintracht gegen Störung und 1670-Tarnung gegen Reise. Je Paarung und Botstil gab es **24 unabhängige Seedblöcke**, beide Startreihenfolgen und blockweise wechselnde physische Sitze. Jeder Block hielt Ziehungs- und Policy-Zufallsströme soweit möglich über die Varianten fest. Nach unterschiedlichen Spielzügen entwickeln sich Decks und Reaktionen weiter auseinander. Normal und Taktik sind getrennt ausgewiesen. Gepaarte, nach Deckpaarung geschichtete 95-%-Bootstrap-Bänder über 3.000 Wiederholungen sind deskriptiv, ohne Korrektur für Mehrfachvergleiche. [Regelplan](2026-12-27-rules-design-plan.md) · [Forschungsprotokoll](PROTOCOL.md)

## Was die vier Stellschrauben verändern

Haupteffekte sind Durchschnittsdifferenzen über die übrigen drei Faktoren. Prozentwerte stehen in Prozentpunkten. „Fertigkeit mit Änderung“ zählt einen gespielten Skill mit unmittelbar beobachtbarer Änderung am Brett, bei Zuständen oder bei Kartenressourcen. Die Karte selbst aus der Hand auszugeben reicht dafür nicht. Das ist ein Nutzungsmaß und keine Aussage über den Wert des Effekts im gesamten Spiel.

| Botstil | Faktor | Startpunktquote | Remis | Fertigkeiten mit Änderung je Sitz/Partie | Ziehstapel irgendwann leer |
| --- | --- | ---: | ---: | ---: | ---: |
| Normal | Starthand 4 → 5 | -0,3 [-2,5 bis 1,7] | 0,5 [-2,0 bis 2,9] | -0,01 [-0,04 bis 0,03] | 16,5 [14,7 bis 18,3] |
| Normal | Rundennachzug 3 → 4 | -0,7 [-2,2 bis 0,8] | 0,5 [-1,4 bis 2,4] | -0,03 [-0,06 bis 0,00] | 29,6 [27,6 bis 31,5] |
| Normal | Aktionen 3 → 4 | 1,8 [0,0 bis 3,7] | -2,2 [-4,9 bis 0,6] | 0,53 [0,49 bis 0,56] | 10,3 [9,0 bis 11,7] |
| Normal | Figurenlimit 2 → 3 | -0,8 [-2,9 bis 1,1] | -0,8 [-4,1 bis 2,3] | -0,46 [-0,51 bis -0,42] | -3,6 [-5,6 bis -1,8] |
| Taktik | Starthand 4 → 5 | 0,2 [-2,0 bis 2,3] | 0,4 [-2,0 bis 2,7] | -0,02 [-0,06 bis 0,01] | 16,2 [14,4 bis 17,9] |
| Taktik | Rundennachzug 3 → 4 | 0,4 [-1,1 bis 2,0] | 1,6 [-0,5 bis 3,8] | -0,05 [-0,08 bis -0,02] | 34,6 [32,7 bis 36,5] |
| Taktik | Aktionen 3 → 4 | 1,7 [0,0 bis 3,5] | -2,9 [-5,3 bis -0,6] | 0,48 [0,45 bis 0,50] | 12,5 [11,0 bis 14,0] |
| Taktik | Figurenlimit 2 → 3 | -0,8 [-3,0 bis 1,3] | -3,5 [-6,5 bis -0,6] | -0,50 [-0,54 bis -0,46] | -6,0 [-8,2 bis -3,8] |

- **Aktionen:** Die vierte Aktion brachte im Mittel rund eine halbe wirksame Fertigkeit pro Person. Die Partie wächst von 18 auf 24 reguläre Aktionen. Der Anteil von Aktionen mit erzwungenem Pass stieg im Screening nur geringfügig. Ein leerer Stapel heißt hier nicht, dass jemand keine Handkarten mehr hat.
- **Figurenlimit:** Eine dritte erlaubte Figur brachte in den 16 Zellen im Mittel rund **1,95 zusätzliche direkt gespielte Figuren pro Sitz und Partie**. Gleichzeitig sanken wirksame Fertigkeiten um **0,46 bis 0,50**. Bei vier Karten Nachzug verstärkte sich diese Verdrängung. Die Interaktion Nachzug × Figurenlimit lag bei **−0,21** (Normal) und **−0,14** (Taktik) Fertigkeiten je Sitz. Das gilt auch dann, wenn es mehr beobachtete direkte Konter gab.
- **Nachzug und Starthand:** Vier statt drei Karten zwischen den Runden erhöhten das Leerspielen des 15er-Stapels um **29,6 bis 34,6 Prozentpunkte**. Fünf Startkarten zusammen mit dem erhöhten Nachzug verstärkten diesen Effekt zusätzlich um **22 bis 23 Punkte** gegenüber einer rein additiven Rechnung. Das zusätzliche Nachziehen senkte die Remis nicht verlässlich.
- **Weitere Wechselwirkungen:** Vier Aktionen und drei direkte Figuren verstärkten beim Taktikbot den Startvorteil gegenüber der additiven Erwartung um **3,3 Punkte** [0,3 bis 6,4]. Fünf Startkarten zusammen mit drei Figuren erhöhten dort den Remiseffekt gegenüber der additiven Erwartung um **6,2 Punkte** [1,4 bis 10,9]. Die Normalpolicy stützt diese beiden Effekte weniger klar. Alle sechs paarweisen Wechselwirkungen und beide Policies stehen in den Daten.

## Unabhängiger Holdout

Nach den vorher festgelegten Schutzschwellen blieb im Screening diese empirisch nicht dominierte Menge: **4/3/3/3, 4/3/4/3, 4/4/3/3, 4/4/4/2, 4/4/4/3, 5/3/3/3, 5/3/4/2, 5/3/4/3, 5/4/3/2, 5/4/3/3, 5/4/4/2**. Die Auswahl für den Holdout erfolgte anhand der vier getrennten Ziele. **4/4/3/3** für Fairness, **5/3/3/3** für tiefe Comebacks, **4/4/4/3** für Remis und **5/4/4/2** für Fertigkeiten. Dazu kam der unveränderte Standard. **5/3/4/2** war nicht dominiert, belegte aber bei keiner der festgelegten Auswahlregeln den ersten freien Platz. Nach dem Holdout bleiben **4/3/3/2, 4/4/3/3, 5/4/4/2** auf der entsprechend geschützten Frontier dieses kleinen Prüffeldes. Das ist eine Menge von Tradeoffs, keine Freigabeempfehlung.

Jede Tabellenzeile umfasst 192 Partien. Startpunktquote enthält Remis als halben Punkt. Daneben steht die Startsiegquote nur unter entschiedenen Partien. Ein tiefes Comeback ist ein Sieg aus mindestens zwei Punkten Rückstand nach der zweiten Runde. Die frühe Führung bleibt belohnt, wenn die führende Seite am Ende gewinnt.

| Botstil | Variante | Startender S/R/N | Startpunkte % / Startsieg ohne Remis % | Remis % | Tiefe Siege / Chancen | Führung gehalten % | Wirksame Skills je Sitz | Stapel leer % |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Normal | 4/3/3/2 | 78/58/56 | 55,7 / 58,2 | 30,2 | 0/29 | 82,5 | 0,78 | 0,3 |
| Normal | 4/4/3/3 | 81/53/58 | 56,0 / 58,3 | 27,6 | 0/29 | 84,2 | 0,40 | 5,7 |
| Normal | 5/3/3/3 | 85/47/60 | 56,5 / 58,6 | 24,5 | 0/31 | 82,8 | 0,46 | 0,8 |
| Normal | 4/4/4/3 | 88/48/56 | 58,3 / 61,1 | 25,0 | 0/42 | 82,3 | 0,87 | 14,6 |
| Normal | 5/4/4/2 | 82/62/48 | 58,9 / 63,1 | 32,3 | 0/26 | 82,1 | 1,32 | 53,6 |
| Taktik | 4/3/3/2 | 57/71/64 | 48,2 / 47,1 | 37,0 | 0/25 | 85,1 | 0,82 | 2,1 |
| Taktik | 4/4/3/3 | 78/58/56 | 55,7 / 58,2 | 30,2 | 1/30 | 81,7 | 0,34 | 8,1 |
| Taktik | 5/3/3/3 | 80/55/57 | 56,0 / 58,4 | 28,6 | 0/22 | 76,5 | 0,41 | 0,8 |
| Taktik | 4/4/4/3 | 70/57/65 | 51,3 / 51,9 | 29,7 | 0/36 | 79,0 | 0,85 | 25,0 |
| Taktik | 5/4/4/2 | 64/69/59 | 51,3 / 52,0 | 35,9 | 0/26 | 83,2 | 1,24 | 68,5 |

**Kein Comeback-Schalter:** Der Standard hatte zusammen **0/54** tiefe Siege. In den vier Holdout-Kandidaten gab es insgesamt einen, bei **4/4/3/3** und der Taktikpolicy. Diese Variante verschob in dem Prüffeld jedoch die Startpunktquote Taktik von **48,2 % auf 55,7 %** und senkte bei beiden Bots die wirksamen Fertigkeiten. Die Remis ließen sich damit nicht zuverlässig unter das angepeilte Niveau von 20 % bringen.

| Botstil | Variante | Rückstand −1: S/R/Fälle | −2: S/R/Fälle | ≤−3: S/R/Fälle |
| --- | --- | ---: | ---: | ---: |
| Normal | 4/3/3/2 | 0/19/91 | 0/2/25 | 0/0/4 |
| Normal | 4/4/3/3 | 4/17/104 | 0/0/22 | 0/0/7 |
| Normal | 5/3/3/3 | 3/15/85 | 0/2/23 | 0/0/8 |
| Normal | 4/4/4/3 | 1/20/88 | 0/2/33 | 0/0/9 |
| Normal | 5/4/4/2 | 2/16/80 | 0/1/23 | 0/0/3 |
| Taktik | 4/3/3/2 | 2/12/76 | 0/1/17 | 0/0/8 |
| Taktik | 4/4/3/3 | 1/18/79 | 1/0/25 | 0/0/5 |
| Taktik | 5/3/3/3 | 6/21/93 | 0/0/19 | 0/0/3 |
| Taktik | 4/4/4/3 | 0/26/88 | 0/0/29 | 0/0/7 |
| Taktik | 5/4/4/2 | 2/13/75 | 0/2/25 | 0/0/1 |

## Risiken, Konter, Kartenwert und Tempo

**5/3/4/2 im Screening:** Wirksame Skills je Sitz lagen bei Normal bei **1,52 statt 0,96**, bei Taktik bei **1,45 statt 0,92**. Die sechs vermessenen Ketten hatten **7 statt 4** legale Abschlussfenster bei Normal und **7 statt 2** bei Taktik. Vollendet wurden **1 statt 0** bzw. **2 statt 1**. Selbst mit einer weiteren Aktion blieben diese genauen Ketten selten. Zugleich erreichten **15,5 % / 22,2 %** der Sitze irgendwann einen leeren Stapel, gegenüber **1,6 % / 3,1 %** im Standard-Screening. Beobachtet wurden durchschnittlich **13,05 / 13,33** verschiedene Handkarten nach **11,56 / 11,78**. Mehr Karten im Umlauf sind mehr Gelegenheiten und weniger Variation durch die Ziehung zugleich.

**Konter und Kartenertrag:** Beim Holdout-Standard zählten wir **232 / 216** tatsächlich veränderte gegnerische Ziele (Normal/Taktik, je 192 Partien). Die Varianten steigerten diese Anzahl auf **289–322 / 243–283**. Das umfasst etwa Schweigen, Ortswechsel, Kontrolle und veränderte Schutzmarker nach einer legalen direkten Zielwahl. Es ist kein Maß für die Qualität der Konter. Als zusätzliche Stichprobe wurde bei jedem vierten Seedblock die erste gewählte Fertigkeit und Figur gegen einen anderen vom fairen Normalbot vorgeschlagenen legalen Kartenzug gerechnet. Die gewählten Fertigkeiten erzielten im Standard gegenüber diesen Alternativen netto **+19 Ortsführungen in 32** (Normal) bzw. **+19 in 35** Fällen (Taktik), also etwa **+0,59 / +0,54 je Vergleich**. Die erste Figur war bei **+0,04 / +0,02**. Das sind unmittelbare Vergleiche in bereits ausgewählten Zuständen. Sie bewerten keine späteren Zieh-, Aufbau- oder Kontervorteile. Die Nähe der ersten Figuren zu alternativen guten Figuren ist mit dieser Messung vereinbar.

**Pakt gegen Konstanz:** Im Vergleich derselben zwei Gegner streute Pakt Test 2 gegen Kontrolle stärker als Ortsdruck. Bei **5/3/4/2** betrug die nach Startreihenfolge getrennt berechnete Streuung der Ruhmdifferenz **1,80 / 1,52** für Pakt und **1,23 / 1,21** für Ortsdruck. Gegen Bewegung sah der Vergleich anders aus. Weder Risikodeck noch Ortsdruck dominierten beide Gegner. Bei Normal nahm Pakt in **5/3/4/2** Partie-Punkte gegen Bewegung mit **52,1 %**, gegen Kontrolle mit **22,9 %**. Taktik erzielte **41,7 %** und **28,1 %**. Im ganzen Screening dieser Variante wählten die Policies je **sieben** Czart-Wagnisse bei **139 / 123** legalen Fenstern. Das misst ihre Nutzung in den beobachteten Zuständen. Ein sichtbarer Effekt früher Planung oder einer bewussten Risikoauswahl durch Menschen bleibt offen.

**Aufwand:** 4 Aktionen kosteten sechs zusätzliche reguläre Züge pro Partie. Im Holdout stieg die instrumentierte Normal-Botzeit vom Standard (rund 19 ms) bei den Vier-Aktionen-Varianten auf etwa 28–29 ms pro Partie, taktisch von 91 ms auf etwa 110–157 ms. Diese Zahlen stammen aus parallelen Engine-Läufen mit Messinstrumenten und sind keine menschliche Spieldauer. Der vorbereitete Lauf brauchte **162,9 s Wandzeit und 793,9 CPU-s**. Der Holdout wurde mit **1.920 Cache-Treffern** und **null neuen Partien** identisch reproduziert. Historische Spiele wurden nicht eingerechnet.

## Verifikation und Entscheidung

Die Sandbox prüfte die tatsächlichen Zugfolgen, Aktions- und Figurenlimits sowie legale Rundenbestätigungen in sämtlichen Partien. Im Standard waren 24 vollständige Spuren identisch zur unmodifizierten v56-Engine. 40 gezielte Invarianzprüfungen hielten Botentscheidungen bei veränderter verdeckter Hand, verdeckter Figur, unbekanntem Stapel oder Authority-Seed stabil. Übertrag bedeutet hier die bestehende Logik: Unmarkierte Handkarten bleiben, vorläufig markierte Karten werden am Rundenende entfernt, das Brett wird geräumt, Sagenseiten bleiben. Ein gezielter Test erreichte das mit dem Ostrogski-Gewölbe aus legalem Start. Opętany konnte bei Limit drei als dritte direkte Figur eine bestehende gegnerische Figur übernehmen. Vier kontrollierte Figuren bedeuteten dabei drei direkte Ausspiele. Unter Limit zwei wurde der Zug ausgeschlossen. Keine neue Beschwörung oder Übertrag-Regel wurde eingeführt.

Die separate lokale Browser-Vorschau wurde über den regulären Werkstatt-Einstieg in **5/3/4/2** durchgespielt. Sichtbar waren fünf Startkarten, vier Aktionen pro Runde, drei nachgezogene Karten und das Endergebnis nach drei Runden. Der Browserlauf wurde mit Passen durchgeführt. Karteninteraktionen und die übrigen 15 Kombinationen wurden im Forschungsläufer geprüft. Kein Live-Abruf und keine Veröffentlichung der Spielregeln.

**Phase B bleibt ein eigener Versuch.** Die Resultate rechtfertigen noch keinen neuen Standard für Hand und Tempo. Der Engpass bei Rückständen von zwei oder mehr Ruhmpunkten ist damit konkret genug, um mit konstantem Standard die zusätzliche Finalortwertung und das freiwillige Wagnis ausschließlich mit bereits erspieltem Ruhm separat zu prüfen. Eine bloße Abnahme der Remis genügt dabei nicht: Erhaltene frühe Führungen und freiwillig statt automatisch gewählte Wagnisse gehören zu den Entscheidungskriterien.
