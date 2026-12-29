# Podania v66 · Unabhängige Prüfung des einmaligen Figurentauschs vor Runde 9

**Ergebnis.** Der Tausch senkte die erzwungenen ersten Pässe von 38 auf 1 bei 480 Sitzentscheidungen. 37 Zwangspässe wurden verhindert, ohne einen neuen auszulösen. 19 dieser 37 Verhinderungen entfielen auf andere Listen als den alten Warszawa-Starter. Es gab keinen Hinweis auf mehr Aufholsiege. Der Tausch ist als Hilfe gegen einen blockierten Rundenbeginn belegt. Eine Wertungs- oder Comebackregel folgt daraus nicht.

## Abgrenzung

Fortsetzung des [gepaarten v66-R9-Screenings](./2026-12-29-v66-r9-variants-screen.md). Nur der Figurentausch wurde unabhängig bestätigt. Das Ortsduo war in allen Holdout-Partien aus und erhält keinen weiteren Test. Der Holdout verwendet den unveränderten v66-Quellstand `575341ed5cae022757a7f63877143568de51de3e` im Grundformat und keine anderen Regelversuche. Vor den Läufen fixiert: 20 unabhängige Seedblöcke aus den ersten 20 Werten des v66-LCG ab `0x96e05a3d`, ohne Überschneidung mit dem Screening. Ursprüngliches Warszawa–Reise, vorhandene Warszawa-Präsenz–Reise sowie Reise–Kontrolle. Je Seedblock, Paar und fairer Politik beide physischen Sitzreihenfolgen mit derselben Startspielerzuordnung. Die beiden Warszawa-Listen haben dieselben Gegner, Ortsangebote und Blockzuordnungen. 240 Standardpräfixe bis zur Wertung von Runde 8, anschließend 480 gepaarte Fortsetzungen. Das sind 240 neue Spielzustände mit je zwei Bedingungen. Aufwand 28,8 CPU-Sekunden und 25,7 Sekunden Wandzeit.

Wie im Screening kann nur nach dem gewöhnlichen Nachzug, vor dem ersten Zug von Runde 9, einmal eine Karte aus einer figurenlosen Hand gegen die erste noch im eigenen Stapel liegende Figur getauscht werden. Die Hand wird nicht größer. Die abgegebene Karte geht unten in den Stapel. Die Testpolitik nimmt ohne Nicht-Pass-Alternative auf dem noch leeren Startbrett an, bevor sie die Ersatzkarte kennt. Sie sieht keine fremde Hand oder Ziehfolge. Alle Brettzüge nach dem Tausch mussten in der Engine legal sein. Auf dem Brett des jeweils erreichten ersten Zuges wurde auch ein zweiter Vergleich durchgeführt. Dabei wurde nur der eigene Kartentausch für die Prüfung der legalen Züge rückgängig gemacht. Das trennt eine echte neu geöffnete Entscheidung von einem anderen Gegenzug im gepaarten Verlauf.

## Ergebnis

| Deck | Sitze | Angebote / Annahmen | Erste Zwangspässe Standard → Tausch | Verhindert | Auf demselben Brett zusätzlich bestätigte Annahmen | Zwangspässe insgesamt in R9 Standard → Tausch |
|---|---:|---:|---:|---:|---:|---:|
| Warszawa | 80 | 18 / 18 | 18 → 0 | 18 | 18 | 54 → 0 |
| Warszawa-Präsenz | 80 | 8 / 8 | 9 → 1 | 8 | 8 | 27 → 3 |
| Reise | 240 | 10 / 10 | 8 → 0 | 8 | 9 | 22 → 0 |
| Kontrolle | 80 | 3 / 3 | 3 → 0 | 3 | 3 | 16 → 7 |
| **Gesamt** | **480** | **39 / 39** | **38 → 1** | **37** | **38** | **119 → 10** |

Die gepaarte Reduktion beim ersten Zug betrug 7,7 Prozentpunkte, mit einem deskriptiven Bereich von 5,2 bis 10,6 Punkten über 4.000 Ziehungen vollständiger Seedblöcke. Normal verhinderte 20 und Taktik 17 Zwangspässe. In 35 der 39 Annahmen wurde genau die erhaltene Figur im ersten Zug gespielt. Zwei Annahmen hätten im tatsächlich gepaarten Standardverlauf keinen ersten Zwangspass bedeutet. Beim Vergleich auf dem identischen Brett bestand in einem der 39 Fälle bereits eine Alternative. Der einzig verbleibende erste Zwangspass lag bei Warszawa-Präsenz. In diesem Fall war die Hand ohne Figur und im Stapel lag keine mehr. Es wurde weder eine Karte erfunden noch eine Pflicht zum Tauschen ausgelöst. Die vorab gesetzte Ressourcenhürde war mindestens acht Verhinderungen, ein positiver unterer Bereich, mindestens die Hälfte auf demselben Brett bestätigt und mindestens eine Verhinderung außerhalb des alten Warszawa. Der Anteil des alten Starters sollte unter 75 % liegen. Beobachtet wurden 18 von 37 Verhinderungen beim alten Starter, rund 49 %.

Bei 211 Rückständen nach Runde 8 gingen die Siege von 19 auf 16. In der vorab ausgewerteten Gruppe mit zwei bis vier Punkten Rückstand gingen sie von 5 auf 3 aus 120 Fällen. Insgesamt blieben es 35 Remis; neun Partien wechselten die Endklassifikation. Ursprüngliches Warszawa erzielte in beiden Armen 0,5 von 80 Matchpunkten gegen Reise, die Präsenzvariante 23,5 gegen 23,0. Der bessere Deckaufbau hilft wesentlich mehr gegen diese Paarung als die einzelne Ressourcenoption. Die unabhängige Stichprobe bestätigt den Zugnutzen ohne Beleg für einen positiven Effekt auf den Ausgang aus einem Rückstand.

## Menschlicher Test und Grenzen

Eine sinnvolle freiwillige Probe würde zwei konkrete Situationen vergleichen. Die erste Hand hat wirklich keinen brauchbaren Zug, die zweite kann trotz fehlender Figur ein vorhandenes Veto oder einen anderen legalen Zustandszug spielen. Der Preis muss erkennbar sein: Eine bekannte Karte geht unten in den Stapel, die Handgröße bleibt gleich, und die Ersatzfigur ist vor der Zustimmung unbekannt. Das vorgeschaltete Spiel war in Screening und Holdout unverändert. Daraus folgt keine Aussage darüber, ob Spieler bei vorher bekanntem Tausch bewusst Figuren aufbrauchen, bis Runde 9 eine Stützhand aufbauen oder die Bedingung bei der Deckkonstruktion ausnutzen. Die v66-Wertungsobergrenze bleibt gleich.

Das Ortsduo erhöhte im ersten Screening die Zielortkonzentration um 2,6 Prozentpunkte und gewann in der Zielgruppe nur eine zusätzliche Partie. In den zwölf Partien mit genau vier Ruhm Rückstand gab es zwar zwei Boni an die zurückliegende Seite, aber keinen veränderten Ausgang. Das reicht für keine vorab angekündigte Vollpartieprobe. Spielcode, private Werkstatt und Gast-/öffentliche Versionen wurden nicht verändert. Kein Browser- oder menschlicher Test wurde für die isolierten Regelzweige behauptet.
