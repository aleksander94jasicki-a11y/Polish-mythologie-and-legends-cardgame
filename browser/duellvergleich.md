# Duellvergleich und Drachenprototyp

Getestete Spielfassung: [`acdb21b`](../index.html), Podania 0.6 mit Mobilbrett. Die Experimente laufen im Node-Testwerkzeug. Die Ergebnisse in den ersten Abschnitten stammen aus dem damaligen Vergleich. Die spätere anwählbare Testregel steht im letzten Abschnitt.

## Ergebnis

| Variante | Remis Seeds 1–80 | Remis Seeds 50.001–50.080 | Remis gesamt | Auftaktseite gewinnt | Gegenseite gewinnt |
|---|---:|---:|---:|---:|---:|
| Live-Regeln | 46,1 % | 44,8 % | 45,5 % | 26,6 % | 27,9 % |
| Chronikbonus | 46,1 % | 44,8 % | 45,4 % | 26,4 % | 28,2 % |
| Anlauf | 49,4 % | 47,6 % | 48,5 % | 27,7 % | 23,8 % |
| Drachenhort | 45,6 % | 43,9 % | 44,7 % | 27,2 % | 28,1 % |
| Kurzer Drachenhort | 45,6 % | 43,8 % | 44,7 % | 27,3 % | 28,0 % |

Pro Variante liefen 23.040 Partien in zwei getrennten Seed-Blöcken. Die Prozentwerte beziehen sich auf alle Partien. Der Startvorteil meint die Seite, die die **Partie** eröffnet. In späteren Runden wechselt der Auftakt wie im Spiel. Die gespiegelten Sitzläufe wiederholen dieselbe Partie und dienen der Sitzprüfung. Sie sind keine zusätzlichen unabhängigen Stichproben.

- **Chronikbonus.** „Sage erzählen“ kostet weiterhin eine Aktion. Wer den Ort dadurch zur Sagenseite wendet und bei der nächsten Wertung allein kontrolliert, erhält dort einen zusätzlichen Ruhm. Die Bots erzählten 762 statt 38 Sagen. Trotz 652 Boni blieben nur 12 von 23.040 Remis aus.
- **Anlauf.** Eine hörbare Figur erhält bei der Aktion „Reisen“ eine Stimme mehr, wenn das Ziel davor der Gegenseite allein gehörte und die Figur dort Stimmen zählen kann. Die Bots reisten deutlich häufiger. Die Remisquote stieg um 3,0 Prozentpunkte. Mehr Orte blieben leer.
- **Drachenhort.** Die längere Sperre ergab 170 Remis weniger, die kurze 182 weniger. Beide Verbesserungen blieben in jedem Block unter einem Prozentpunkt. Die Bots spielten den Drachen in den Live-Regeln 7.960-mal, mit dem langen Hort 3.716-mal und mit dem kurzen 3.720-mal. Im langen Versuch gab es 270 erfolgreiche Schafattrappen und 104 allgemeine Konter. Im kurzen waren es 174 und 16. Das sind Bot-Entscheidungen.

Für eine Regelveröffentlichung war ein Rückgang um drei Prozentpunkte in beiden Blöcken die Untergrenze. Keine Variante erreicht ihn. Beide Drachenversuche schränken die Drachenkarte zudem deutlich ein. Ein Versuch mit menschlichen Spielern kann zeigen, ob die längere Sperre durch den Gegenangriff verständlich und spannend bleibt.

Unter den Live-Regeln waren 46.226 Ortswertungen ohne Stimmen und 42.544 beim höchsten positiven Stimmwert geteilt. Ein zusätzlicher Reiseanreiz kann einen Ort öffnen und zugleich einen anderen leeren. Das erklärt, warum mehr Züge allein den Gleichstand nicht zuverlässig verringern.

## Drachenhort im Versuch

- **Erste eigene Aktion.** Der Drache darf nur als erste Aktion des Sitzes in der Runde ausgespielt werden. In der zweiten Aktion stehen die normalen Züge an den übrigen Orten zur Verfügung.
- **Flucht.** Eigene und gegnerische Figuren verlassen den gewählten Ort gemeinsam. Wer den Drachen spielt, wählt dafür einen leeren, für Bewegung offenen Ort. Fehlt dieser oder können Figuren wegen einer Wegsperre oder eines Ankers nicht fliehen, ist der gewählte Drachenort kein legales Ziel. Auf einem leeren Schauplatz braucht der Drache kein Ausweichziel.
- **Sperre.** Solange der Hort aktiv ist, kann keine andere Figur dort ausgelegt oder hinbewegt werden. Das gilt auch für verborgene Figuren. Die lange Sperre hält bis zur Vertreibung, Reise des Drachen oder zum Rundenende. Im Kurzversuch endet sie spätestens nach der nächsten Aktion. Der Hort zieht nicht mit dem Drachen weiter.
- **Schafattrappe.** Szewczyk Skuba kann von einem anderen für Bewegung offenen Ort aus den Drachen herüberlocken. Das kostet seine normale Ausspielaktion und gilt auch als zweite Aktion. Ohne Drachen hält Skuba selbst seine Stellung und ist gegen gegnerisches Versetzen geschützt. Sein vorhandener Basilisken-Konter bleibt verfügbar.
- **Allgemeiner Konter.** Eine hörbare eigene Figur an einem anderen für Bewegung offenen Ort kann eine Aktion einsetzen, um den Drachen zu sich zu vertreiben. So öffnet sich der Hort auch in einem Deck ohne Skuba. Die Figur muss nicht zum Hort reisen.

Der Test prüft den vollen Tisch ohne Ausweichort, eine verankerte Figur, beide Seiten am gleichen Drachenort, erste und zweite Aktion, Bewegung und direkten Eintritt, Skuba und den allgemeinen Konter. Ein Umzug öffnet den Hort, ohne am Ziel einen weiteren auszulösen. Die lokale Vorschau im veröffentlichten Layout wurde für beide Laufzeiten bei 390 und 1280 Pixeln durchgespielt. Geprüft wurden Flucht, gesperrter Eintritt, Skuba als zweite Aktion, die gesperrte zweite Drachenkarte, ein erlaubter Zug am anderen Ort und die verdeckte Handübergabe.

## Ausgangswerte je Paarung

Je Zeile 640 Partien über beide Seed-Blöcke samt Sitzspiegeln. Decknamen entsprechen den stabilen IDs im Deckeditor. „A gewinnt“ und „B gewinnt“ folgen der Tabellenreihenfolge, unabhängig vom Startrecht.

| Deck A / Deck B | A gewinnt | B gewinnt | Remis | Auftaktseite gewinnt | Gegenseite gewinnt |
|---|---:|---:|---:|---:|---:|
| krakow / krakow | 9,7 % | 10,3 % | 80,0 % | 16,9 % | 3,1 % |
| krakow / warszawa | 19,7 % | 36,9 % | 43,4 % | 30,3 % | 26,3 % |
| krakow / mobil | 9,7 % | 53,4 % | 36,9 % | 33,8 % | 29,4 % |
| krakow / schutz | 2,8 % | 30,9 % | 66,3 % | 12,5 % | 21,3 % |
| krakow / pakt | 9,4 % | 53,4 % | 37,2 % | 28,8 % | 34,1 % |
| krakow / stadttor | 5,3 % | 45,9 % | 48,8 % | 20,6 % | 30,6 % |
| krakow / patt | 6,9 % | 63,4 % | 29,7 % | 34,1 % | 36,3 % |
| krakow / wette | 5,9 % | 68,4 % | 25,6 % | 36,9 % | 37,5 % |
| warszawa / warszawa | 20,6 % | 19,4 % | 60,0 % | 23,4 % | 16,6 % |
| warszawa / mobil | 11,6 % | 35,0 % | 53,4 % | 21,9 % | 24,7 % |
| warszawa / schutz | 12,2 % | 41,9 % | 45,9 % | 24,7 % | 29,4 % |
| warszawa / pakt | 14,1 % | 34,7 % | 51,3 % | 20,9 % | 27,8 % |
| warszawa / stadttor | 8,8 % | 49,7 % | 41,6 % | 23,8 % | 34,7 % |
| warszawa / patt | 6,3 % | 47,8 % | 45,9 % | 26,3 % | 27,8 % |
| warszawa / wette | 4,4 % | 59,1 % | 36,6 % | 32,2 % | 31,3 % |
| mobil / mobil | 20,3 % | 23,4 % | 56,3 % | 19,4 % | 24,4 % |
| mobil / schutz | 28,8 % | 17,8 % | 53,4 % | 27,8 % | 18,8 % |
| mobil / pakt | 40,0 % | 21,9 % | 38,1 % | 32,8 % | 29,1 % |
| mobil / stadttor | 43,8 % | 13,8 % | 42,5 % | 30,9 % | 26,6 % |
| mobil / patt | 20,6 % | 34,1 % | 45,3 % | 24,1 % | 30,6 % |
| mobil / wette | 16,6 % | 43,1 % | 40,3 % | 32,5 % | 27,2 % |
| schutz / schutz | 13,4 % | 16,6 % | 70,0 % | 15,3 % | 14,7 % |
| schutz / pakt | 18,4 % | 34,7 % | 46,9 % | 22,2 % | 30,9 % |
| schutz / stadttor | 17,2 % | 27,2 % | 55,6 % | 19,1 % | 25,3 % |
| schutz / patt | 8,4 % | 45,3 % | 46,3 % | 25,3 % | 28,4 % |
| schutz / wette | 11,3 % | 50,6 % | 38,1 % | 30,9 % | 30,9 % |
| pakt / pakt | 26,9 % | 29,4 % | 43,8 % | 21,9 % | 34,4 % |
| pakt / stadttor | 31,9 % | 21,9 % | 46,3 % | 25,0 % | 28,8 % |
| pakt / patt | 13,1 % | 56,3 % | 30,6 % | 35,6 % | 33,8 % |
| pakt / wette | 15,3 % | 51,9 % | 32,8 % | 39,1 % | 28,1 % |
| stadttor / stadttor | 21,3 % | 25,9 % | 52,8 % | 15,6 % | 31,6 % |
| stadttor / patt | 6,9 % | 53,4 % | 39,7 % | 26,9 % | 33,4 % |
| stadttor / wette | 10,0 % | 57,2 % | 32,8 % | 30,6 % | 36,6 % |
| patt / patt | 30,3 % | 26,3 % | 43,4 % | 25,3 % | 31,3 % |
| patt / wette | 23,4 % | 37,2 % | 39,4 % | 31,6 % | 29,1 % |
| wette / wette | 29,4 % | 30,0 % | 40,6 % | 37,8 % | 21,6 % |

Bewegung hat gegen den riskanten Pakt einen Vorteil (40,0 zu 21,9 Prozent Siege). Gegen Schutz kehrt sich das Verhältnis für Pakt um (34,7 zu 18,4). Die Pakt-Bots wählten das Risiko in 2.574 Situationen und spielten den Czart in 9.604 Situationen sicher. Die 79,5 Prozent Erfolge beim Wagnis beziehen sich auf die schon ausgewählten Fälle. Der Bot nutzt dabei die verbleibende Kartenmischung ohne Kenntnis der obersten Karte. Das Ergebnis beschreibt keine feste Erfolgschance für Spielerinnen und Spieler.

## Reproduzieren

Mit Node.js im Projektordner:

```sh
node browser/playtest.cjs
for variant in basis chronik anlauf drache drache-kurz; do
  node browser/duellvergleich.cjs "$variant" 80 1
  node browser/duellvergleich.cjs "$variant" 80 50001
done
```

Das JSON enthält Rohzahlen pro Paarung und Variante. Pro Seed werden Starthände, Nachziehreihenfolge und Orte fixiert. Jedes Deck eröffnet einmal. Beide Partien werden zusätzlich mit vertauschten Sitznummern wiederholt. Unterschiede beim Sitztausch brechen den Lauf ab. Die Seed-Blöcke wurden für alle Varianten identisch verwendet.

Der bestehende Bot bewertet jeweils den unmittelbar folgenden Brettzustand mit einem kleinen reproduzierbaren Zufallsanteil. Für die Chronik berücksichtigt er auch den erwarteten Ruhmbonus der schon beanspruchten Orte. Die Studie deckt acht Decks ab, inklusive beider Starter und Mischdecks. Langfristige Planung, menschlicher Spielspaß und die Balance in Drei- oder Viererpartien sind damit nicht gemessen.

## Anwählbarer Drachenhort mit Nachziehbonus

Auf [Podania mit Drachenhort](https://aleksander94jasicki-a11y.github.io/Polish-mythologie-and-legends-cardgame/?drachenhort=1) beginnt ein Botduell mit der Testregel und dem Rezept **Torwache und Gegenstoß**. In **Partie und Decks** lässt sich die Regel für das Botduell oder zwei am selben Gerät umschalten. **Neue Partie** übernimmt die Auswahl. Der normale Einstieg, der Druckbogen sowie der Modus zu dritt und zu viert verwenden die Standardregeln.

Die optionale Regel übernimmt den langen Drachenhort oben. Neu ist **einmal je Spieler und Partie eine zusätzliche Karte** zu Beginn der Folgerunde, wenn der eigene Drache einen aktiven Hort bis zur Wertung in Runde 1 oder 2 hält. Die Zusatzkarte kommt nach dem regulären Nachziehen und der Ortswette. Ist der Stapel dann leer, wird kein Bonus verbraucht. Die Stimme des Drachen, die Ortswertung und die zwei Aktionen je Runde verwenden ihre bisherigen Regeln.

| Regel | Remis | Auftaktseite gewinnt | Drache ausgespielt | Aktionsfenster mit Hort | Schafattrappen | Allgemeine Konter | Bonuskarten |
|---|---:|---:|---:|---:|---:|---:|---:|
| Standard | 45,49 % | 26,57 % | 7.960 | 0 | 0 | 0 | 0 |
| Ursprünglicher Hort | 44,75 % | 27,17 % | 3.716 | 8.330 | 270 | 104 | 0 |
| Hort mit Nachziehbonus | 45,37 % | 26,61 % | 6.122 | 14.294 | 486 | 566 | 3.732 |

**Aktionsfenster** zählt jeden aktiven Hort vor jeder Aktion. Ein Hort, der zwei Aktionen übersteht, zählt zweimal. Die Zähler enthalten die Sitzspiegel. Die zusätzliche Karte erhöhte die Drachen-Nutzung und machte den Hort häufiger angreifbar. Je nach Paarung verändert sich das Kräfteverhältnis. Die Bots gewinnen mit Torwache gegen Schutz häufiger als mit den Standardregeln. Gegen das Rezept Offene Ortswette bleibt Torwache im Nachteil.

| Deck A / Deck B | Standard | Ursprünglicher Hort | Hort mit Nachziehbonus |
|---|---:|---:|---:|
| krakow / stadttor | 34 / 294 / 312 | 84 / 254 / 302 | 36 / 320 / 284 |
| warszawa / stadttor | 56 / 318 / 266 | 110 / 302 / 228 | 38 / 398 / 204 |
| mobil / stadttor | 280 / 88 / 272 | 312 / 76 / 252 | 174 / 156 / 310 |
| schutz / stadttor | 110 / 174 / 356 | 160 / 160 / 320 | 74 / 300 / 266 |
| pakt / stadttor | 204 / 140 / 296 | 206 / 140 / 294 | 84 / 256 / 300 |
| stadttor / patt | 44 / 342 / 254 | 56 / 386 / 198 | 132 / 254 / 254 |
| stadttor / wette | 64 / 366 / 210 | 70 / 320 / 250 | 134 / 212 / 294 |

Je Zelle stehen Siege für A, Siege für B und Remis in dieser Reihenfolge. Pro Paarung liefen 640 Spiele und pro Regelvariante 23.040 Spiele. Die Parameter sind dieselben wie oben. Im Testmodus bewertet der Bot eine mögliche eigene Bonuskarte mit einem kleinen Zusatzwert und gewichtet gegnerische Bonuskarten entsprechend als Nachteil, solange jeweils noch genug Karten für das Nachziehen im Stapel sind. Die Zahlen beschreiben Entscheidungen dieses Bots.

```sh
for variant in basis drache drache-plus; do
  node browser/duellvergleich.cjs "$variant" 80 1
  node browser/duellvergleich.cjs "$variant" 80 50001
done
```

Geprüft sind die bestehenden Regeltests und der einmalige Nachziehbonus inklusive vertreiben, leerem Stapel und Schlussrunde. Auf dem Spielbrett wurden Opt-in, Standard, Skubas Schafattrappe, der allgemeine Konter, die Erstaktionsgrenze, die geschützte Handübergabe und der sichtbare Nachziehstatus bei 390 und 1280 Pixeln geprüft. Ein Test auf einem physischen iPhone oder mit Safari steht aus.
