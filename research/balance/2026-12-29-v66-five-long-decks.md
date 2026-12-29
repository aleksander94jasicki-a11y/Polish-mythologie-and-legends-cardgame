# Podania v66 · Fünf Langpartie-Decks im Vergleich

## Ergebnis

„Wege öffnen“ lag in diesem Feld bei **78,9 % Punkten** und gewann jede der vier direkten Vergleiche. Sein engster Gegner war „Pakt auf Probe“ mit **46 / 12 / 22** aus Sicht von „Wege öffnen“. Warszawa erreichte **6,4 %** und gewann gegen „Wege öffnen“ **1 von 80** Partien bei zwei Remis. Der geprüfte Einzeltausch verringerte die Zugblockade, aber der Vorsprung im frischen Vergleich blieb bei **3,1 Prozentpunkten**. Er unterschritt die vorher festgelegte Schwelle von 8 Punkten. Die Listen bleiben unverändert.

## Versuchsaufbau

V66 mit Langpartie-Regelversion 5 und Engine-Fingerprint `45bb911cc453754890baa364996dc1e6b5e1cb2a2f69e59df0ba47e9427f52ec`. Vier manuelle Importrezepte und der vorhandene Warszawa-Starter, ohne Spiegelspiele derselben Liste. Zwei Seiten, zehn Runden, 30 einzigartige Spielkarten, drei angebotene Orte pro Deck, vier Startkarten, zwei Basisnachzüge, drei reguläre Aktionen und höchstens zwei direkt ausgespielte Figuren je Runde. Das Brett wurde wie im normalen Spiel aus beiden Ortslisten gezogen. Standardinitiative, gedeckelte Zweitwertung und Drachenhort aus.

Die zehn verschiedenen Paarungen nutzten dieselben 20 unabhängigen Seedblöcke. Der eingebaute LCG startete bei `0xd4ab6f21`. Normal spielte gegen Normal und Taktik gegen Taktik. Pro Seed und Politik wurden die beiden Decks auf den physischen Sitzen vertauscht. Der zuerst spielende physische Sitz wechselte nach Blockindex. Jedes Deck begann damit einmal pro Block und Politik. Bei gleichem Seed sind die Hände wegen der reihenfolgeabhängigen Mischung des Spiels nicht zwingend gleich. Die Bots nutzten unveränderte getrennte Zufallsströme. Der ältere Fairness-Check beschreibt deren Informationsgrenzen. Die Taktikpolitik wertet wenige modellierte gegnerische Antworten aus und kann geplante menschliche Kombinationen übersehen.

Die Intervalle sind deskriptive 95-%-Perzentilintervalle über 4.000 Ziehungen vollständiger Seedblöcke. Gemeinsame Seeds wurden für zusammengefasste Kennzahlen gemeinsam resampelt. Die Intervalle sind zur Einordnung einzelner Vergleiche gedacht. Es gibt keine Korrektur für die Auswahl der jeweils schlechtesten Paarung. Remis zählt einen halben Punkt.

## Ergebnisse je Paarung

Je Zeile 80 Spiele, davon 40 pro Politik. W / R / N und Punkte beziehen sich auf das zuerst genannte Deck. Intervalle und die letzten beiden Spalten sind in Prozent.

| Erstes Deck | Gegner | W / R / N | Punkte | 95-%-Band | Normal / Taktik |
| --- | --- | ---: | ---: | ---: | ---: |
| Stimmen sichern | Wege öffnen | 21 / 9 / 50 | 31,9 % | 18,8 bis 45,6 | 28,8 / 35,0 |
| Stimmen sichern | Pakt auf Probe | 23 / 14 / 43 | 37,5 % | 26,9 bis 48,1 | 43,8 / 31,3 |
| Stimmen sichern | Stimmen retten | 29 / 18 / 33 | 47,5 % | 40,0 bis 55,6 | 50,0 / 45,0 |
| Stimmen sichern | Warszawa | 65 / 10 / 5 | 87,5 % | 79,4 bis 95,0 | 87,5 / 87,5 |
| Wege öffnen | Pakt auf Probe | 46 / 12 / 22 | 65,0 % | 55,6 bis 74,4 | 63,8 / 66,3 |
| Wege öffnen | Stimmen retten | 64 / 8 / 8 | 85,0 % | 77,5 bis 91,9 | 86,3 / 83,8 |
| Wege öffnen | Warszawa | 77 / 2 / 1 | 97,5 % | 93,8 bis 100,0 | 96,3 / 98,8 |
| Pakt auf Probe | Stimmen retten | 48 / 15 / 17 | 69,4 % | 62,5 bis 76,3 | 68,8 / 70,0 |
| Pakt auf Probe | Warszawa | 73 / 5 / 2 | 94,4 % | 89,4 bis 98,8 | 96,3 / 92,5 |
| Stimmen retten | Warszawa | 73 / 6 / 1 | 95,0 % | 91,9 bis 98,1 | 95,0 / 95,0 |

| Deck | W / R / N in 320 Spielen | Punkte | 95-%-Band | Schwierigste Paarung |
| --- | ---: | ---: | ---: | --- |
| Stimmen sichern | 138 / 51 / 131 | 51,1 % | 44,7 bis 57,5 | Wege öffnen · 31,9 % |
| Wege öffnen | 237 / 31 / 52 | 78,9 % | 74,4 bis 83,8 | Pakt auf Probe · 65,0 % |
| Pakt auf Probe | 186 / 46 / 88 | 65,3 % | 61,1 bis 69,7 | Wege öffnen · 35,0 % |
| Stimmen retten | 131 / 47 / 142 | 48,3 % | 45,2 bis 51,7 | Wege öffnen · 15,0 % |
| Warszawa | 9 / 23 / 288 | 6,4 % | 3,9 bis 9,2 | Wege öffnen · 2,5 % |

Normal hatte 51 Remis in 400 Spielen, Taktik 48 in 400. Insgesamt gewannen die Startspieler 339 der 701 entschiedenen Spiele und erreichten 48,6 % Punkte über alle Partien. Das deskriptive Band von 44,3 bis 52,6 % bietet in diesem Feld keinen klaren Startvorteil. Nach Runde 3 gewannen 152 von 609 zurückliegenden Seiten noch, 77 erreichten ein Remis. Nach Runde 8 waren es 43 Siege aus 701 Rückständen und 76 Remis.

| Rückstand | Nach Runde 3 häufig / Sieg / Remis | Nach Runde 8 häufig / Sieg / Remis |
| --- | ---: | ---: |
| 1 Ruhm | 312 / 103 / 49 | 204 / 31 / 48 |
| 2–3 Ruhm | 266 / 47 / 25 | 318 / 12 / 28 |
| 4+ Ruhm | 31 / 2 / 3 | 179 / 0 / 0 |

## Spielplan im normalen Zugverlauf

Ein Fenster ist eine reguläre Entscheidung, in der mindestens eine legale Aktion den beschriebenen Effekt auf dem tatsächlichen Brett erzielen konnte. Für konkrete Folgen wurden legale Kandidaten in Kopien des Brettzustands geprüft. Ein Fenster kann in mehreren aufeinanderfolgenden Zügen vorkommen. Eine gewählte Aktion kann einen anderen legaleffektiven Zielpunkt als der getestete Kandidat haben. In allen unten angegebenen Fenstern gab es mindestens einen legalen Zug außerhalb der jeweiligen Aktionsfamilie. Die Zahlen messen die Auswahl dieser Bots und keine menschlichen Vorlieben.

| Deck und erkennbare Aktion | Fenster | Ausgewählt | Tatsächlich aufgelöst | Spiele mit Auflösung |
| --- | ---: | ---: | ---: | ---: |
| Stimmen sichern · Rękawka stärkt zwei hörbare Figuren | 24 | 17 | 17 | 17 / 320 |
| Wege öffnen · normale Reise löst Weles aus | 22 | 10 | 8 | 8 / 320 |
| Pakt auf Probe · freiwilliges Czart-Wagnis | 720 | 12 | 12 | 12 / 320 |
| Stimmen retten · Spiegel, Jadwiga, Stanisław oder Wasser stellt Stimme wieder her | 129 | 80 | 80 | 78 / 320 |
| Warszawa · gezielter Basiliskenblick bringt einen Gegner zum Verstummen | 222 | 220 | 220 | 219 / 320 |

Bei „Wege öffnen“ kamen neun weitere Weles-Auslösungen durch andere Aktionen hinzu. Normale Reise gelang 1.299-mal aus 1.326 gewählten Reisen bei 6.123 Entscheidungen mit mindestens einer legalen Reise. „Stimmen retten“ brachte 1.384 von 1.417 gewählten normalen Reisen tatsächlich ans Ziel. Die häufigere Reise allein erklärt die Ergebnisse daher nicht. „Wege öffnen“ gewann in 658 von 3.200 Runden mindestens zwei Orte. Weles zählt hier als eine mögliche Zugkette, nicht als Erklärung für die Stärke der Liste.

„Pakt auf Probe“ wählte in 276 von 720 Wagnisfenstern die sichere Czart-Auslage. Unter den zwölf eingegangenen Wagnissen gab es vier Treffer und acht Fehlschläge. Das ist keine Schätzung der Ziehwahrscheinlichkeit. Das vermeintliche Risikodeck erzielte seine gute Feldquote überwiegend in Partien ohne diesen Zug. „Stimmen retten“ nutzte seine benannte Wiederherstellung sinnvoll, obwohl es gegen „Wege öffnen“ lediglich 15 % Punkte erreichte. Auch „Stimmen sichern“ beherrschte Wiederherstellung mit 102 wirksamen Einsätzen. Die Listen haben je Paar 11 bis 19 gemeinsame Spielkarten. Die Bezeichnungen sind Lernpfade und kein Beleg eines ausbalancierten Metaspiels.

## Ressourcen

Je Deck 9.600 reguläre Entscheidungen. Farnblütenwahl und Rundenbestätigung zählen hier nicht mit. „Nur Passen“ heißt, dass die Engine keine andere legale Aktion anbot. Alle 3.694 dieser Entscheidungen geschahen mit mindestens einer Handkarte. Die 26 Entscheidungen mit leerer Hand gingen deshalb nicht automatisch mit einem Zwangspass einher.

| Deck | Leere Hand | Leerer Stapel | Nur Passen | Nur Passen in Runden 8–10 | Mindestens zwei Orte gewonnen |
| --- | ---: | ---: | ---: | ---: | ---: |
| Stimmen sichern | 3 | 199 | 712 | 301 / 2880 | 481 / 3200 |
| Wege öffnen | 18 | 39 | 257 | 106 / 2880 | 658 / 3200 |
| Pakt auf Probe | 1 | 300 | 772 | 259 / 2880 | 600 / 3200 |
| Stimmen retten | 4 | 6 | 604 | 238 / 2880 | 472 / 3200 |
| Warszawa | 0 | 49 | 1349 | 572 / 2880 | 209 / 3200 |

Alle 593 Entscheidungen mit leerem Stapel lagen in den letzten drei Runden. Warszawa war besonders oft blockiert, ohne dass fehlende Handkarten oder ein leerer Stapel dafür als allgemeine Erklärung ausreichen. Seine 220 erfolgreichen Basiliskenblicke sprechen außerdem dagegen, fehlendes Verstummen als alleinige Schwachstelle zu behandeln.

## Isolierter Gegentest

Warszawa–„Wege öffnen“ und „Stimmen retten“–„Wege öffnen“ passierten die vorab gesetzte Schwächehürde. Nur die extremere Paarung wurde weiterverfolgt. Der einzelne Tausch **Farnblüte → Herr Twardowski** testete mehr unmittelbar spielbare Präsenz und Nachzug. Karten- und Ortsreihenfolge blieben ansonsten gleich. In einer konkreten legalen Starthand (Seed `2767580725`) konnte die Ausgangsliste nur passen. Mit dem Tausch kam eine hörbare Figur mit einer Stimme aufs leere Brett und zog eine Karte.

Der Vergleich nutzte 20 andere Seedblöcke ab `0x1dea906b`, beide Sitzfolgen und beide Politiken, zusammen 80 Spiele je Arm. Im Paarvergleich W / R / N aus Sicht Warszawas.

| Politik | Spiele je Arm | Ursprung | Tausch | Punktänderung in pp | Gepaarter 95-%-Bereich in pp |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gesamt | 80 | 0 / 0 / 80 | 2 / 1 / 77 | 3,1 | 0,0 bis 6,9 |
| Normal | 40 | 0 / 0 / 40 | 1 / 1 / 38 | 3,8 | 0,0 bis 10,0 |
| Taktik | 40 | 0 / 0 / 40 | 1 / 0 / 39 | 2,5 | 0,0 bis 7,5 |

Die nur durch Passen abschließbaren Entscheidungen sanken von 348 auf 285 aus je 2.400 regulären Entscheidungen. In den letzten drei Runden sanken sie von 156 auf 123. Die Farnblüte war bei 497 Entscheidungen auf der Hand, in 26 legal und wurde viermal gewählt. Herr Twardowski war in 48 Entscheidungen auf der Hand, in 47 legal und wurde 37-mal gewählt. Die Aufstellung wurde dadurch unmittelbar flexibler. Die Verbesserung der Paarung verfehlte die Schwelle und bietet keine Grundlage für einen Decktausch. Dass die Baseline im frischen Block null Punkte erzielte, ist ein Stichprobenergebnis und keine Aussage über ihre mathematische Gewinnchance.

## Aufwand und Reichweite

800 abgeschlossene Panelpartien, davon null Treffer aus exakten früheren Caches, sowie 5.103 gezielte Kandidatenprüfungen auf Zustandskopien. Laufzeit 70,4 s, CPU 74,9 s. Ein vorher abgebrochener Lauf hatte eine Auswertungslücke bei der Wertung nach offener Farnwahl. Nach Korrektur der Auswertung lief derselbe feste Plan. Der Spielcode blieb dabei unverändert. 160 Partien für den einzelnen Tausch, 15,3 s Laufzeit und 16,9 s CPU. Die vier früheren v66-Code-Browsertests und ältere 3-Runden- oder vorangehende Engine-Stände wurden nicht in die Zahlen eingerechnet.

Dieses Feld beschreibt fünf konkrete Listen unter zwei feststehenden Bots. Es gibt keine menschlichen Partien, keine Aussagen über Spielspaß und keine neue Live-Prüfung. Die veröffentlichte v66 und die getrennten Regelversuche bleiben unverändert. Siehe [Forschungsprotokoll v2](PROTOCOL.md) und [Informationsgrenzen der Bot-Politiken](2026-12-27-bot-fairness.md).
