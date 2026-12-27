# Phase B · Finalort und Ruhmwagnis im Drei-Runden-Format

Historischer Sandboxversuch mit v56 und 4/3/3/2. Die Ergebnisse sind keine Evidenz für das neue 30-Karten-/Zehn-Runden-Format. **Keine Variante erfüllte alle vorher festgelegten Kriterien.** Finalort plus +2/−1 erzeugte im frischen Test 6/30 (Normal) bzw. 4/30 (Taktik) Siege aus mindestens zwei Ruhm Rückstand, nach 0/30 in beiden Standards. Die Führung überlebte dagegen nur 75,4 % und 75,0 % der Partien mit einer Führung nach Runde 2, nach 90,0 % und 87,5 % im Standard. Das unterschritt die Toleranz von höchstens acht Prozentpunkten Verlust.

## Verfahren

Alle sechs Kombinationen aus Bonusort aus/an und Wagnis aus/+1/−1/+2/−1 wurden mit der echten Engine gespielt. Der Bonusort stand vor der Partie öffentlich fest, jede Position war in je acht der 24 gespiegelten Seedblöcke pro Paarung vertreten. Der Ort brachte ausschließlich bei eindeutiger Führung am Ende des Finales einen zusätzlichen Ruhm. Ein Wagnis setzte mindestens einen schon erspielten Ruhm voraus, wurde vor dem ersten Finalzug unabhängig gewählt oder abgelehnt und erst nach beider Wahl offengelegt. Wer das Ziel gewann, erhielt netto +1 oder +2, wer es verlor −1, bei geteiltem Ort blieb der Ruhm unverändert. Gleiche Ziele wurden getrennt abgerechnet. Gewöhnlicher Ruhm blieb als eigener Abrechnungsposten erhalten.

Die Entscheidungsheuristik simulierte acht öffentliche Szenarien mit eigenen Handkarten, geschätzten Gegnerkonstellationen und unabhängigen Seeds. Sie wählte nur einen Zielort mit geschätztem Vorteil über Verzicht und berücksichtigte die Gefahr eines schlechteren Matchausgangs. Die verdeckte Entscheidung des Gegenübers blieb in dieser Prognose außen vor. Beide faire v55-Bots gewichteten bekannte Finalanreize erst während der Finalrunde. Menschen könnten den angekündigten Ort früher vorbereiten. Keine Übertragung auf andere Wagnispolitiken oder menschliche Präferenzen.

2.880 Screening- und 2.304 frische Holdout-Partien, 24 unabhängige Seedblöcke je Paarung und Botstil, gespiegelt und nach Paarung blockweise gebootstrappt. Keine Nachkalibrierung. 2.304 Cache-Treffer reproduzierten die Holdout-Daten ohne erneutes Spielen. Wandzeit 90,1 Sekunden, CPU-Zeit rund 577 Sekunden. Schwellen: mindestens +2 Prozentpunkte tiefe Siege, positives unteres Band in beiden Policies und akzeptable Führung, Fairness und Remis. Die Startpunktquote zählt Remis als halben Punkt. Wagnisquoten beziehen sich auf die jeweils berechtigten Sitze.

| Bot | Variante | Startpunkte % | Remis | Tiefe Siege / Fälle | Frühe Führung gehalten % | Wagnis bei Führung | Wagnis bei Rückstand |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| normal | Standard | 56,0 | 47/192 | 0/30 | 90,0 | 0/130 | 0/126 |
| normal | Wagnis +1/−1 | 56,0 | 39/192 | 0/30 | 82,3 | 10/130 | 100/126 |
| normal | Wagnis +2/−1 | 56,0 | 29/192 | 2/30 | 79,2 | 10/130 | 119/126 |
| normal | Finalort | 53,4 | 37/192 | 0/30 | 83,1 | 0/130 | 0/126 |
| normal | Finalort und +1/−1 | 53,1 | 38/192 | 2/30 | 80,8 | 66/130 | 62/126 |
| normal | Finalort und +2/−1 | 55,7 | 42/192 | 6/30 | 75,4 | 66/130 | 98/126 |
| tactical | Standard | 49,5 | 64/192 | 0/30 | 87,5 | 0/120 | 0/107 |
| tactical | Wagnis +1/−1 | 55,2 | 46/192 | 0/30 | 78,3 | 10/120 | 84/107 |
| tactical | Wagnis +2/−1 | 53,9 | 45/192 | 3/30 | 70,8 | 10/120 | 102/107 |
| tactical | Finalort | 50,8 | 55/192 | 0/30 | 74,2 | 0/120 | 0/107 |
| tactical | Finalort und +1/−1 | 50,8 | 45/192 | 4/30 | 74,2 | 54/120 | 57/107 |
| tactical | Finalort und +2/−1 | 53,1 | 46/192 | 4/30 | 75,0 | 54/120 | 81/107 |

## Befunde

- **Finalort allein** zog 76,9 % und 74,7 % der Finalaktionen auf den Ort, gegenüber 33,3 % und 34,7 % am entsprechenden Ort im Standard. Der Finalbonus veränderte im selben Endzustand 39 bzw. 44 von 192 Matchausgängen, aber keine der 30 Möglichkeiten zu einem tiefen Sieg je Policy ergab einen Sieg. In der Taktik-Stichprobe sank die Führungserhaltung von 87,5 % auf 74,2 %.
- **Asymmetrisches Wagnis allein** ermöglichte 2/30 und 3/30 tiefe Siege. Die Unsicherheitsbänder schlossen null ein. Die zurückliegenden berechtigten Sitze wählten es in 119/126 und 102/107 Fällen. Das lässt in dieser Policy wenig Raum für eine echte Verzichtsentscheidung. Führende wählten es in jeweils zehn Fällen von 130 bzw. 120. Ihr beobachteter Nettoertrag war bei den jeweils zehn ausgewählten Wagnissen +7. Das belegt keinen Vorteil eines erzwungenen Wagnisses für alle Führenden.
- **Kombination +2/−1:** Die Verbesserung tiefer Siege lag bei +20,0 und +13,3 Prozentpunkten. Die gepaarten Bänder reichten etwa von +7,1 bis +35,0 und von +3,1 bis +26,1 Punkten. Führende wählten häufiger (66/130 und 54/120) und erzielten netto +39 bzw. +34 Ruhm. Der tatsächliche Matchausgang verbesserte sich auf der bereits gespielten Finaltrajektorie für jeweils neun Führende und verschlechterte sich für fünf bzw. vier. Diese Gegenrechnung hält die gespielten Reaktionen fest. Sie ist kein Vergleich des gesamten Strategieverlaufs ohne Wagnis.
- **Gegenmittel:** Im kontrollierten Spielzustand setzten beide auf denselben Ort. Wars hielt ihn gegen Passen und Seite 1 gewann 5:0. Der Basiliskenblick schaltete Wars aus, drehte Ort und Wagnisse, und Seite 2 gewann 5:0. Auf getrennten Orten konnten beide einen positiven Wagnisertrag erhalten.

20 vollständige Standardspuren stimmten mit v56 überein. Randfälle prüften fehlenden Ruhm, dieselbe und getrennte Zielwahl, Rückerstattung bei Gleichstand, stabile Halbzeitstände und den optionalen gedeckelten Tiebreaker erst nach Ruhmgleichstand. Fünf gezielte Änderungen unbekannter Gegnerhand, Stapel, Ziehreihenfolge, Authority-Seed und noch nicht offengelegter Wahl ließen die Politik invariant. Die aktive Browserprobe war beim Formatwechsel nicht abgeschlossen. Kein Live-Abruf und keine Regelveröffentlichung.

Phase A 5/3/4/2 bleibt ein historischer Kandidat für den separaten Vergleich mit 4/3/4/2. Das neue Format wird getrennt untersucht. [Regelplan](2026-12-27-rules-design-plan.md) · [Aggregate](2026-12-27-rules-phase-b.json)
