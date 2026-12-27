# Podania · Zuflucht im Gaj Prowego

## Regel im lokalen Versuch

Helmold berichtet vom Hain des Prowe als Gerichtsort und von gewährter Zuflucht. Die Reaktion mit einem Aktionspreis ist für Podania entworfen. [Helmold, Chronica Slavorum I.84](https://www.jassa.org/?page_id=10175#:~:text=never%20to%20be%20denied%20asylum)

Die Sagenseite erwacht nach der bisherigen Ortsregel. Erst wenn der gegnerische Basilisk oder Mond-Twardowski eine zuvor offene und hörbare Figur dort tatsächlich verstummen lässt, kann ihr Besitzer die Stimme sofort wiederherstellen. Dafür gibt der Platz seinen nächsten noch offenen regulären Zug in derselben Runde ab. Er darf ablehnen und dann regulär spielen. Das Angebot erscheint höchstens einmal je Runde im Hain, auch nach einer Ablehnung. Hat der betroffene Platz keinen eigenen Zug mehr, entsteht kein Angebot. Die Figur bleibt am Ort, kann erneut verstummen und erhält keinen zusätzlichen Schutz. Bereits gewerteter Ruhm bleibt bestehen. Die bestehende Schutzregel gegen feindliches Wegschieben gilt weiterhin.

## Messung

320 vollständige Langpartien mit 20 frischen gepaarten Seedblöcken. Zwei Deckpaarungen, zwei faire Bot-Politiken, gespiegelter Start und zwei Arme. Je Arm bilden der Hain, Karczma Rzym und Brzeg Wisły den gleichen, je Seed identisch angeordneten Ortsbestand. Beide Arme spielen zehn Runden mit 30 einzigartigen Karten pro Deck, vier Startkarten, zwei Basisnachzügen, drei regulären Aktionen und maximal zwei direkt gelegten Figuren je Platz und Runde. Alle Spiele durchliefen 60 reguläre Aktionsplätze. Die Reaktionspolitik bewertet den öffentlichen Stimmengewinn gegen einen alternativen regulären Zug. Der Taktikbot schaut zusätzlich mögliche Antworten an. Gegnerhand, Identität verdeckter Figuren und unbekannte Stapelreihenfolge liegen außerhalb seiner Beobachtung. Laufzeit 26,7 Sekunden, CPU-Zeit 29,2 Sekunden.

| Deck 1 gegen Deck 2 | Bot | Original S/R/N | Zuflucht S/R/N | Angebote | Angenommen |
|---|---|---:|---:|---:|---:|
| Reise gegen Störung | Normal | 13/5/22 | 13/5/22 | 1 | 1 |
| Schutz gegen Kraków | Normal | 9/10/21 | 9/10/21 | 0 | 0 |
| Reise gegen Störung | Taktik | 6/8/26 | 6/12/22 | 6 | 5 |
| Schutz gegen Kraków | Taktik | 7/7/26 | 6/9/25 | 0 | 0 |

Im Pilot erwachte der Hain in 80 von 160 Partien. Es gab sieben Angebote, sechs Annahmen und eine Ablehnung. Alle sechs angenommenen Reaktionen kosteten einen tatsächlichen regulären Zug. Vier gerettete Figuren waren bei der Wertung erneut ausgeschaltet oder fehlten am Ort. In den übrigen zwei Fällen änderte die gerettete Stimme bei unverändertem Wertungsbrett den Sieger am Hain. Das misst die Stimme im tatsächlich entstandenen Brettzustand. Der Vergleich mit dem besten alternativ einsetzbaren Zug ist eine separate Frage.

Zwei gezielte Fortsetzungen vergleichen diese Wahl direkt. Im reproduzierbaren Eröffnungszug bleibt Jacek nach der Annahme hörbar, Basilisk hält den Ort trotzdem. Beide Wege enden im gleichen Rundenergebnis von 0:2 Ruhm. In einem kontrollierten zweiten Zustand endet die Annahme 0:1, die Ablehnung 0:2. Beide Bots raten dort dennoch zur Ablehnung. Dieser einzelne Verlauf zeigt eine Grenze ihrer Bewertung. Er ist kein Nachweis für eine allgemeine Empfehlung.

Das vorab gesetzte Minimum von 20 Reaktionsfenstern wurde verfehlt. Die vier zusätzlichen Remis von Reise gegen Störung mit Taktikbot reichen angesichts der wenigen Auslösungen und zwei getesteten Paarungen für keine allgemeine Balanceaussage. 30/160 Remis im Vergleichsarm und 36/160 im Pilot. Die mitgelieferten Intervalle für die Ergebnispunktquote je Paarung verwenden Seedblöcke als Einheit. Ein Intervall [0,0] bedeutet bei der kleinen Zahl aktiver Fälle lediglich, dass die Stichprobe in dieser Paarung keine Änderung der Ergebnispunktquote enthielt. Es gibt keine menschliche Vergleichsstichprobe. Der Versuch bleibt lokal.

## Verifikation

14 deterministische Enginefälle decken unter anderem das sichtbare Angriffsziel, Unterdrückung, Schutz und Spiegel, aktive Drachenblockade, zweite Treffer, ausstehende Aktionskosten, letzte Zugfenster, Rundenabschluss, Speichern und die Informationsgrenze der Reaktionsauswahl ab. Im Browser führte eine deterministische Übungspartie vom normalen Werkstatt-Einstieg über Ausspielen, Reisen und tatsächliches gegnerisches Anvisieren zur Zuflucht. Nach Speichern und Neuladen konnte der betroffene Platz annehmen und den regulären Zug abgeben. Bei Ablehnung war ein regulärer Zug verfügbar und die Figur blieb stumm. Geprüft auf Desktop sowie im 390-px-Rahmen mit 375 px nutzbarer Breite in DE, EN, PL und FA (RTL), ohne horizontalen Seitenüberstand. Die Prüfung erfolgte im Browser-Viewport. Die vollständigen Zehn-Runden-Partien wurden in der Engine ausgeführt.
