# Podania · Zwei oder drei Nachzüge im 30-Karten-Prototyp

**Entscheidung für die Vorschau:** Zwei Basisnachzüge, drei bleiben als Vergleich wählbar. Kein Regelrelease.

## Versuch

30 verschiedene Karten und drei separate Orte pro Person, vier Karten Starthand, drei Aktionen und höchstens zwei direkt gespielte Figuren pro Runde. Im Zweierduell zehn Runden, unveränderte Reihenfolge der Standardinitiative und Ruhmwertung, optionaler Tiebreaker aus. Orte, Decklisten und übrige Parameter bleiben für jedes Versuchspaar identisch. Kein Recycling oder Verlust bei leerem Stapel. Schon ohne Karteneffekte werden bei vollständigem Nachzug (4 + 9×2 = 22) bzw. (4 + 9×3 = 31) Karten angefordert.

Fünf feste Paarungen aus sechs Startrezepten: Pakt gegen Reise, Kraków gegen Warszawa, Schutz gegen Störung, Pakt gegen Störung, Reise gegen Schutz. 24 gemeinsame unabhängige Seed-Blöcke, zwei gespiegelte Starts, zwei faire Botstrategien, zwei Nachzugvarianten. Insgesamt 960 neue vollständige Partien, 240 je Botstrategie und Nachzug. Die gleichen Blöcke wurden für beide Varianten verwendet; Ablauf und Zufallsverbrauch können nach abweichenden Zügen auseinanderlaufen. 30,08 s Wandzeit, 153,39 CPU-s; warmer Lauf: 960 Cachetreffer, null neue Spiele, gleicher Ergebnis-Digest. Die Begleitdaten enthalten Blockdefinition, Zähler und explorative 95%-Bootstrapbänder für die gepaarten Differenzen.

## Ergebnisse

| Kennzahl | Normal 2 → 3 | Taktik 2 → 3 |
|---|---:|---:|
| Nur Passen legal | 992/14.400 → 535/14.400 | 871/14.400 → 412/14.400 |
| Leere Hand am eigenen Zug | 12/14.400 → 0 | 1/14.400 → 0 |
| Stapel jemals leer, pro Sitz | 36/480 → 480/480 | 81/480 → 480/480 |
| Stapel vor Runde 10 leer | 3/480 → 431/480 | 8/480 → 460/480 |
| Nicht erfüllte angeforderte Nachzüge pro Sitz | 0,02 → 4,35 | 0,06 → 4,89 |
| Legale Züge durchschnittlich | 9,19 → 13,74 | 8,91 → 13,66 |
| Verschiedene Karten-/Aktionsoptionen durchschnittlich | 4,38 → 5,96 | 4,28 → 5,92 |
| Gespielte Fertigkeiten und Gegenstände je Partie | 4,91 → 5,06 | 5,01 → 4,79 |
| Punktquote des Startspielers (Remis zählt halb) | 45,0 % → 45,2 % | 48,1 % → 46,7 % |
| Remis | 28/240 → 35/240 | 27/240 → 32/240 |
| Führung nach R2 gehalten | 108/166 → 98/151 | 107/175 → 102/168 |
| Führung nach R5 gehalten | 147/198 → 125/182 | 150/197 → 134/190 |
| Führung nach R8 gehalten | 174/207 → 160/211 | 185/219 → 161/202 |
| Sieg nach ≥2 Ruhm Rückstand in R2 | 13/71 → 9/54 | 14/69 → 10/48 |
| Sieg nach ≥2 Ruhm Rückstand in R8 | 1/141 → 2/111 | 2/146 → 5/118 |

Drei Nachzüge senkten die erzwungenen Pässe um 3,17 bzw. 3,19 Prozentpunkte (gepaarte Bänder −3,79 bis −2,57 bzw. −3,85 bis −2,53). Die deutlich größeren Hände lieferten mehr legale Alternativen. Tatsächlich eingesetzte Fertigkeiten und Gegenstände nahmen dabei nicht systematisch zu. Fast sämtliche Stapel waren vor dem Finale erschöpft. Die späten Aufholsiege blieben selten und ihre Fallzahlen reichen nicht für eine belastbare Änderungsempfehlung. Die Punktquote des Startspielers und die Remisänderungen sind im Versuch unsicher. Zwei Nachzüge lassen mehr Raum für tatsächliche Zieheffekte bis zum Finale und hielten die Hand in dieser Stichprobe fast immer besetzt.

## Verifikation

Die Engine beendete je eine vollständige Partie pro Nachzugvariante und Sitzanzahl (zehn Runden für 2, sieben für 3, fünf für 4, letzteres 2 gegen 2). Acht Beobachtungsinvarianzprüfungen und ein Leerstapel-Fall prüfen, dass unbekannte Karten keine Botwahl verändern und Deckerschöpfung nicht als vorzeitige Niederlage zählt. Die lokale Browserprüfung umfasste ein aktives vollständiges Zehn-Runden-Duell mit Karten- und Fertigkeitenausspielen, Deckcode-Rundlauf, 15-Karten-Altimport als Entwurf, Speichern und Wiederwahl nach Reload. Bei 390 CSS-px waren die vier Sprachen inklusive RTL, ein Ausspiel mit Ortswahl und die geschützte Handübergabe für drei und vier Personen erreichbar. Keine vollständige Drei-/Viererpartie im Browser gemessen, kein Test auf einem physischen Handy und kein menschlicher Zeit-/Spielspaßtest.
