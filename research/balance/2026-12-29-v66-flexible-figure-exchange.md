# Podania v66 · Einmaliger Figurentausch ab Runde 2

**Befund.** Der flexible Tausch war als Hilfe gegen blockierte Rundenanfänge nützlicher als das feste R9-Fenster. Bei unveränderter fairer Taktik fielen die erzwungenen ersten Pässe von 49 auf 22. Die Ansage kann allerdings bewusst genutzt werden, indem man seine letzte Figur früher ausspielt. Die getestete Strategie erzeugte damit zusätzliche Tausche, ließ aber mehr blockierte Runden zurück. Die Regel trägt einen optionalen menschlichen Versuch als Ressourcenschutz. Ein Aufholeffekt oder allgemeiner Balancegewinn ist nicht belegt.

## Fester Vergleich

Unveränderter v66-Regelkern auf `575341ed5cae022757a7f63877143568de51de3e`, Standard-Langpartie 1 gegen 1 und keine Orts- oder Reaktionsprototypen. [Der frühere R9-Holdout](./2026-12-29-v66-r9-exchange-holdout.md) legt den Grundmechanismus fest, spielte die ersten acht Runden aber ohne Ansage. Seine Daten werden nicht mit diesem Versuch zusammengefasst.

Vorab fixiert waren die ersten zehn Seedblöcke des v66-LCG ab `0x8ca37d21`, überschneidungsfrei zu den beiden früheren R9-Stichproben. Je Block zwei physische Sitzfolgen bei gleichem physischen Starter. Die drei Paarungen waren ursprüngliches Warszawa–Wege öffnen, nachgewiesen legales Warszawa-Präsenz–Wege öffnen sowie Stimmen sichern–Stimmen retten. Letzteres war im früheren Fünf-Deck-Feld ein annähernd ausgeglichenes Paar. Seed, Starter und Board-Mischung wurden innerhalb eines Vergleichs konstant gehalten. Fünf Arme mit jeweils 60 vollständigen Partien sind insgesamt 300 Partien in 51,4 CPU-Sekunden und 47,4 Sekunden Wandzeit. Die Zahl unabhängiger Blöcke ist zehn. Die Rollen im Stressarm verwendeten dieselbe faire Taktik wie die Standardpolitik, ergänzt um das unten beschriebene absichtliche Leerspielen. Es gab keinen zusätzlichen Turnierlauf mit einer zweiten Basis-Policy.

Der Tausch ist genau einmal je Spieler und Partie nutzbar. Im flexiblen Arm gibt es das Angebot ab Runde 2 nach dem gewöhnlichen Nachzug und vor dem ersten Zug. Die Hand darf keine Figur enthalten, aber mindestens eine Karte, und im eigenen Stapel muss noch eine Figur liegen. Eine Handkarte kommt nach unten, dafür erhält man die erste Figur des Stapels, ohne ihre Identität vorher zu sehen. Die Hand wird nicht größer, es gibt keine zusätzliche Aktion, und die übrige Stapelreihenfolge bleibt bestehen. Der konservative Bot stimmt zu, wenn auf dem noch leeren Brett kein legaler Nicht-Pass-Zug vorhanden ist. Danach wird auf dem tatsächlich erreichten Brett nochmals geprüft, ob ein Rücksetzen des eigenen Tauschs die Zugblockade wiederherstellt. Die Variante hat keinen Einfluss auf die Ruhmwertungsgrenze.

## Zugfähigkeit und Preis

| Arm | Erste Zwangspässe, 1.080 Starts ab R2 | Tausche | Auf demselben Brett nachweislich neu geöffnet | Erhaltene Figur im ersten Zug gespielt | Siege der im Standard nach R8 zurückliegenden Seite, 49 Fälle |
|---|---:|---:|---:|---:|---:|
| Standard | 54 | 0 | – | – | 3 |
| Fest R9, konservativ | 49 | 8 | 8 | 8 | 3 |
| Flexibel, konservativ | 22 | 47 | 47 | 46 | 4 |
| Fest R9, mit vorheriger Planung | 51 | 9 | 9 | 9 | 3 |
| Flexibel, mit vorheriger Planung | 41 | 58 | 57 | 57 | 3 |

Flexibel verhinderte gegenüber fest R9 **41 beobachtete erste Zwangspässe und führte an 14 anderen Starts zu einem Zwangspass**, insgesamt also 27 weniger. Der deskriptive 95-%-Bereich über 4.000 gepaarte Seedblock-Resamplings beträgt 16 bis 37 weniger pro 60 Partien. Auf dem jeweiligen erreichten Brett waren alle 47 konservativ angenommenen Angebote echte neue Ausspielmöglichkeiten. Das bedeutet nicht, dass alle 47 über die gesamte Partie netto 47 Pässe verhinderten. Frühere Entscheidungen verändern spätere Hände. In 22 späteren Starts war nach bereits verbrauchter flexibler Rettung wieder nur Passen legal. Es gab keine zweite Rettung.

Von 47 flexiblen konservativen Tauschen lagen 35 vor Runde 9, neun in Runde 9 und drei im Finale. 30 abgegebene Karten waren Fertigkeiten, 17 Gegenstände. Fest R9 kostete fünf Fertigkeiten und drei Gegenstände. Im Mittel steigt die Handqualität über den ganzen Spielverlauf nicht stark: Die Summe der verschiedenen direkt legalen Handfiguren an diesen 1.080 Starts lag bei 2.212 mit festem R9 und bei 2.221 mit konservativem flexiblem Tausch. Der messbare Nutzen war die Vermeidung des Nullfalls, nicht mehr Figuren im Durchschnitt. Eine erreichbare Probe bestätigte Tausch und Preis schon in Runde 2 (Seed `1565527897)), Ablehnung bzw. fehlenden weiteren Zugriff nach Benutzung und kein Angebot in Runde 1, nach dem ersten Aktionsfenster oder ohne Figur im Stapel.

| Liste | Konservativ flexibel angenommene und auf demselben Brett bestätigte Tausche | Erste Zwangspässe Standard / fest R9 / flexibel / flexibel mit Planung |
|---|---:|---:|
| Ursprüngliches Warszawa | 11 | 15 / 14 / 8 / 25 |
| Warszawa-Präsenz | 9 | 9 / 8 / 4 / 7 |
| Wege öffnen | 10 | 9 / 9 / 2 / 1 |
| Stimmen sichern | 10 | 12 / 10 / 6 / 6 |
| Stimmen retten | 7 | 9 / 8 / 2 / 2 |

Nur 11 von 47 echten konservativen Öffnungen entfielen auf die alte Warschauer Liste. Die Präsenzliste mit 17 Figuren kam auch ohne Tausch seltener in Not als das Original mit 14. Beide konnten die Ausnahmeregel nutzen. Das ist kein Grund, die Figurendichte bewusst zu senken. Die ursprüngliche Warsaw-Liste erzielte in 20 Partien gegen Reise im Standard keinen Matchpunkt, mit flexiblem Tausch einen halben; die Präsenzliste stieg von 4,5 auf 5,5. Die drei Listenwechsel der Präsenzvariante fassen reale Unterschiede in Figurenanzahl und Kartenqualität zusammen. Der Versuch schätzt keinen isolierten Wert einer zusätzlichen Figur im Deck und hat keine gezielt ausgedünnte Liste gebaut.

## Gezieltes Auslösen und Spielausgang

Der angekündigte Stressbot prüfte am letzten eigenen regulären Zug vor einem berechtigten Rundenstart eine alternative Auslage seiner einzigen Handfigur. Aus dem ungeordneten eigenen Stapel schätzte er die Chance, dass beide normalen Nachzüge keine Figur liefern und eine Figur im Stapel bleibt. Er betrachtete Zugwechsel erst ab 25 % und akzeptierte höchstens eine Bewertungseinheit öffentliche Opportunitätskosten. Die Berechnung verwendet dasselbe faire Brettmodell, keine unbekannte Gegnerhand oder tatsächliche Ziehfolge. Sie führt einen anderen legalen Zug aus und verbraucht die Figur wirklich. Ein angekündigter Vorteil wird zur realen Wahl, wenn als Alternative zum Beispiel eine nützliche Fertigkeit spielbar ist.

Im flexiblen Stressarm wechselte der Bot 20-mal bewusst vom üblichen Zug ab. Zehn davon erzeugten am nächsten Start ein tatsächliches Angebot und wurden angenommen. Bei den anderen zehn erschien nach dem gewöhnlichen Nachzug wieder eine Figur. Alle 20 Abweichungen lagen im Modell zwischen 0,07 und 0,40 Bewertungseinheiten unter dem verworfenen Zug. Sie kosteten im Modell keinen sofortigen Ortspunkt, ließen aber unter anderem Reisen, Fertigkeiten oder Gegenstände liegen. Beim fest angekündigten R9-Arm gab es sechs Abweichungen und nur einen tatsächlichen Tausch daraus. Im legal rekonstruierten Fall `3675221343` spielte Warszawa am letzten Zug vor Runde 4 die einzige Handfigur Świtezianka statt Rękawka. Mit Rękawka wäre eine Figur auf der Hand geblieben und kein Angebot entstanden. Beim alternativen Zug kam das Angebot, und ein Gegenstand wurde abgegeben. Die Regelentscheidung blieb bei geändertem unbekanntem gegnerischem Handinhalt und vertauschten Stapelreihenfolgen identisch. Es handelt sich um eine nachgewiesene Möglichkeit, nicht um den stärksten denkbaren menschlichen Plan.

Das flexible Stressverhalten erhöhte die Tausche von 47 auf 58, aber auch die ersten Zwangspässe von 22 auf 41. Bei einer Annahme war auf dem erreichten Brett ohne Tausch bereits eine Alternative legal. Zwei von 60 Endklassifikationen änderten sich gegenüber dem flexiblen konservativen Arm. Für den Ressourcenvorteil von flexibel gegenüber fest war der Stress-Vergleich unsicher: zehn weniger Pässe, mit einem Bereich von acht mehr bis 26 weniger. Die Auslösung ist damit sichtbar und kostspielig; ihre allgemeine Unrentabilität oder Ungefährlichkeit ist nicht bewiesen.

In den 29 Standardpartien mit derselben Führung nach Runde 3 und 5 gewann diese Seite im Standard und mit festem R9-Zugriff 24-mal, mit flexiblem konservativem Zugriff 23-mal. Bei den 24 Fällen mit einem Standardrückstand von 2–4 Ruhm nach Runde 8 gewann dieselbe zurückliegende Seite unter keiner Regel. Die Remis stiegen in den konservativen Armen von vier auf sechs. Kleine Änderungen in der Partieentscheidung zeigen keine verlässliche Aufholwirkung.

## Entscheidung

Die vor dem Test festgelegte Ressourcenschwelle war mindestens zwölf weniger erste Zwangspässe gegenüber R9, ein positiver unterer Bereich und mindestens die Hälfte der Annahmen als neu geöffnete Züge auf demselben Brett. Der konservative flexible Arm erfüllte sie. Kein Warnwert für Deckkonzentration, Bindung stabiler Führungen oder Änderungen der Endklassifikation unter der Stress-Policy wurde überschritten. Die kleine Stichprobe und nur eine Basis-Policy begrenzen die Aussage.

**Ein optionaler menschlicher Pilot** wäre ein freiwilliger einmaliger Tausch ab Runde 2, mit sichtbarer Ablehnung und klarer Ansage, dass der Ersatz unbekannt ist und die alte Karte unten landet. Man sollte in einem vorher angekündigten Match getrennt zählen, wann der Tausch einen sonst unvermeidbaren Pass spart und wann jemand absichtlich auf die letzte Figur verzichtet, um ihn anzuschalten. Feste R9- und flexible Regel gehören nicht zusammen in dieselbe Partie. Kein Browser- oder menschlicher Test wurde in diesem Auftrag durchgeführt. v66 und alle eingefrorenen Varianten wurden nicht verändert.
