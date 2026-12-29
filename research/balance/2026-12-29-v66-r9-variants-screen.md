# Podania v66 · Zwei getrennte R9-Sandboxversuche

**Zwischenstand.** Der Figurentausch öffnete 24 von 24 beobachteten Zwangspässen im ersten Zug von Runde 9. Davon betrafen elf den alten Warszawa-Starter. Die Präsenzvariante und andere Decks profitierten ebenfalls, aber seltener. Das Ortsduo bot bei einem Rückstand von zwei bis vier Ruhm nur einen zusätzlichen Sieg und verfehlte seine vorab gesetzte Hürde. Für das Duo folgt kein Vollpartietest mit Ansage vor Spielbeginn.

## Versuchsaufbau

Unveränderter v66-Regelkern `575341ed5cae022757a7f63877143568de51de3e`, Standardlangpartie 1 gegen 1 mit 30 Einzelkarten, drei Orten, vier Starthandkarten, zwei Basisnachzügen, drei regulären Aktionen und höchstens zwei direkt gespielten Figuren. Zweitwertung und Drachenhort aus. [Vorheriger Rückstandsaudit](./2026-12-29-v66-late-comeback-audit.md). Die gespeicherten alten Ergebnisse enthalten keine vollständigen Brettzustände. Deshalb wurden 192 Runden-8-Präfixe aus einem kleinen neuen Plan erzeugt: acht Blöcke des v66-LCG ab `0x52a8c771`, je zwei physische Sitzfolgen und faire Normal-gegen-Normal und Taktik-gegen-Taktik. Paare waren Reise–Kontrolle, Pakt–Schutz sowie originales und präsenzstärkeres Warszawa jeweils gegen Reise und Kontrolle. Bei den Warszawa-Paaren waren Seed, physischer Starter und Positionsduo gleich zugeordnet. Rückstände nach Runde 8: 25 Gleichstände, 106 mit 1–2, 42 mit 3–4, 19 mit mindestens 5 Ruhm.

Jeder Zustand lief aus denselben Zufallsstrompositionen getrennt als Standard, Figurentausch oder Ortsduo weiter. Das ergibt 576 zweirundige Fortsetzungen und 26,7 CPU-Sekunden bzw. 23,8 Sekunden Wandzeit. Nach unterschiedlichen legalen Aktionen können Zufallsstrom und Stapel auseinanderlaufen. Die Intervalle sind deskriptive Perzentilbereiche aus 4.000 Resamplings der acht vollständigen Seedblöcke. Weder 576 unabhängige Partien noch unabhängige menschliche Entscheidungen wurden beobachtet.

## Figurentausch

Einmalige Wahl nach dem gewöhnlichen Nachzug vor der ersten R9-Aktion. Die Hand enthält keine Figur, aber mindestens eine abgebbare Karte. Im Stapel muss noch eine Figur vorhanden sein. Erst nach Zustimmung wird die erste Figur gefunden und die abgegebene Karte unten einsortiert. Hand- und Stapelgrößen bleiben gleich, die übrigen Karten behalten ihre Reihenfolge. Die konservative Testpolitik nimmt nur ohne legalen Nicht-Pass-Zug auf dem noch leeren Brett an. Der Bot wählt aus seiner eigenen Hand und sieht den Ersatz vorher nicht. Die Runden 1–8 liefen ohne Ankündigung. Absichtlich auf eine leere Figurenhand zu spielen, war darum kein getestetes Verhalten.

Erreichbare Regelprobe: Im Seed `4269009627` musste der alte Warszawa-Starter ohne Tausch zuerst passen. Mit Tausch war die neue Figur auf demselben Brett regulär spielbar. Die freiwillige Ablehnung änderte den Zustand nicht. Eine zusätzliche legale Probe mit vorhandenem Veto an einem erwachten Ort (Seed `4017839859`) bestätigte, dass eine figurenlose Hand einen anderen brauchbaren Zug haben kann. Mit Figur auf der Hand, ohne Figur im Stapel oder nach der Startphase gibt es kein Angebot.

| Liste | Sitze | Angebote | Angenommen | Verhinderte erste Zwangspässe | Zwangspässe in R9, Standard → Tausch |
|---|---:|---:|---:|---:|---:|
| Reise | 96 | 2 | 2 | 2 | 6 → 0 |
| Kontrolle | 96 | 6 | 6 | 6 | 21 → 4 |
| Pakt | 32 | 4 | 2 | 2 | 8 → 2 |
| Schutz | 32 | 0 | 0 | 0 | 0 → 0 |
| Warszawa | 64 | 11 | 11 | 11 | 35 → 2 |
| [Warszawa-Präsenz](./2026-12-29-v66-warszawa-presence.md) | 64 | 3 | 3 | 3 | 9 → 0 |
| **Gesamt** | **384** | **26** | **24** | **24** | **79 → 8** |

Die Politik lehnte zwei Pakt-Angebote bei legaler Alternative ab. Bei allen 24 Annahmen konnte zusätzlich auf demselben erreichten Brett durch Rücksetzen der eigenen Hand die echte Zugblockade reproduziert werden. In jedem Fall wurde anschließend eine Figur ausgespielt. Es gab keinen durch den Versuchsarm neu verursachten ersten Zwangspass. 24 von 384 entspricht einer Reduktion um 6,25 Prozentpunkte, mit einem deskriptiven Bereich von 3,13 bis 9,64 Punkten. Normal verhinderte 14 und Taktik zehn Fälle. Der alte Starter erzeugte 11 der 24 Verhinderungen, rund 46 % und damit unter der Grenze von 75 % für ein vorwiegend deckeigenes Problem. Der Test unterscheidet Zugfähigkeit und Ergebnis: Siege der nach Runde 8 zurückliegenden Seite gingen insgesamt 11 → 10, bei 2–4 Rückstand 4 → 3. Die Rangpunkte der beiden Warszawa-Listen änderten sich innerhalb ihrer jeweiligen Vergleichsarme nicht. Ein Aufhol- oder Balanceeffekt ist damit offen. Die vordeklarierte Schwelle für eine engere unabhängige Ressourcenprobe war mindestens acht Verhinderungen, davon mindestens die Hälfte auf demselben Brett bestätigt.

## Ortsduo

Die beiden Orte wurden in diesem Versuch erst am R8-Übergang beiden Seiten bekannt. Positionen 1–2, 1–3 und 2–3 wechselten über Seedblöcke. In Runde 9 gab es einmal +1 Ruhm für zwei alleinige Ortsführungen derselben Seite. Die normale Wertung und frühere Punkte blieben gültig. Die bestehenden fairen Politiken erhielten symmetrisch zwei Bewertungseinheiten für die derzeitige Führung an beiden Zielorten. Bei bereits gewerteten Zügen zählt ausschließlich der echte Zusatzruhm. Die Tests deckten bezahlte, geteilte und zwischen Seiten gesplittete Ortsergebnisse ab. Ein zweiter Zusatzruhm in Runde 10 wurde ausgeschlossen. Der Entscheidungscheck ergab für gleiche sichtbare Zustände dieselben Züge bei vertauschter unbekannter Hand und Ziehfolge.

| Kennzahl | Standard | +1 rein rechnerisch auf Standardverläufen | Duo, mit Reaktion ab R8 |
|---|---:|---:|---:|
| Aufholsiege nach R8, alle Rückstände | 11 | 13 | 15 |
| Aufholsiege bei 2–4 Ruhm Rückstand, 99 Fälle | 4 | 5 | 5 |
| Aufholsiege bei 3–4 Ruhm Rückstand, 42 Fälle | 0 | 0 | 0 |
| Remis, 192 Partien | 21 | 21 | 19 |
| Sieg stabiler Führender, 124 Fälle | 106 | 104 | 103 |
| Bonus an R8-Führende / R8-Zurückliegende / bei Gleichstand | – | 8 / 8 / 1 | 12 / 15 / 2 |

Stabil heißt dieselbe alleinige Führung nach Runde 5 und 8. Unter den 27 Bonusvergaben bei einer R8-Führung bekam die führende Seite 12, also rund 44 %. Es gibt hier kein Signal, dass vorwiegend die Führenden den Zusatzpunkt einsammelten. Die Zahl aller zielgebundenen R9-Züge am Ortsduo stieg von 656/989 auf 683/991, also von 66,3 % auf 68,9 % (+2,6 pp, deskriptiv +1,4 bis +4,1). Beide Zielorte waren in beiden Varianten in vier Partien gleichzeitig hörbar umkämpft. Die Ansage erzeugte daher etwas mehr Konzentration, ohne dass in dieser groben Messung an beiden Orten öfter ein hörbarer Wettstreit entstand. Bei 2–4 Ruhm Rückstand war der Zugewinn +1,0 pp (deskriptiv 0,0 bis +3,0); nur die Paarung Reise–Kontrolle lieferte den zusätzlichen Sieg. Die Veränderung der stabilen Führungsbindung betrug −2,4 pp (−5,7 bis 0,0), der Remisquote −1,0 pp (−3,6 bis +1,6). Der Punkt allein änderte bei sieben realisierten Duo-Verläufen die Endklassifikation, davon dreimal zu einem Sieg der zuvor zurückliegenden Seite. Insgesamt änderten sich gegenüber Standard zehn Endergebnisse. Die reine Rechnung und die adaptive Partie sind also unterschiedliche Vergleiche.

Für den Vollpartie-Holdout waren mindestens drei zusätzliche Aufholsiege bei 2–4 Ruhm und ein Vorteil in mindestens zwei Paarungsfamilien festgelegt. Das Duo verfehlte beides. Kein Test mit Ansage vor dem Match und keine Veröffentlichung. Ein menschlicher Test müsste insbesondere zeigen, ob ein sichtbares Ortsduo zwei echte umkämpfte Orte erzeugt oder vor allem Platzierungen umlenkt. Eine Runde mit Nullfigur zu retten ist beim Figurentausch eine klarere und separat prüfbare Frage.
