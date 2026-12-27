# Podania · Finalinitiative und Zugfolge

**Die unabhängige Finalauslosung allein ist ein plausibler Kandidat für einen menschlichen Vergleichstest.** Sie verschiebt die Punktquote des ursprünglichen Starters bei beiden fairen Botstilen in Richtung 50 %. Der Abstand zu 50 % schrumpft um **4,3 Prozentpunkte mit Normal** und **4,0 mit Taktik**. Das bleibt unter der vorab gesetzten praktischen Schwelle von 5 Punkten je Stil. Reine Alternation verlagert den Vorteil deutlich in die Gegenrichtung. Comebacks nach mehr als einem Punkt Rückstand blieben aus. Es gab keine Spieländerung.

## Aufbau und gemessene Reihenfolgen

Werkstatt v56 mit den v55-Fairnesskorrekturen. Drei Aktionen pro Person und Runde, höchstens zwei direkt ausgespielte Figuren, Ruhmwertung und Kartenpool unverändert. A steht in den folgenden Reihenfolgen für die Person, die **die jeweilige Runde** eröffnet.

| Faktor A: Finalstart | Faktor B: Zugfolge in Runde 3 | Runde 1 und 2 | Finalrunde | Wer beginnt die letzte Runde? |
| --- | --- | --- | --- | --- |
| Standard | Standard | A–B–A–B–A–B | A–B–A–B–B–A | Startperson aus Runde 1 |
| Unabhängig ausgelost | Standard | A–B–A–B–A–B | A–B–A–B–B–A | Beide gleich wahrscheinlich |
| Standard | Strikt | A–B–A–B–A–B | A–B–A–B–A–B | Startperson aus Runde 1 |
| Unabhängig ausgelost | Strikt | A–B–A–B–A–B | A–B–A–B–A–B | Beide gleich wahrscheinlich |

Runde 2 eröffnet immer die andere Person als Runde 1. Der unabhängige Finalstart wird erst am Übergang zu Runde 3 verwendet. Die Taktikpolicy simuliert ihre Antworten mit der jeweiligen sichtbaren Reihenfolge. Die noch ausstehende Finalzuteilung steht ihr nicht zur Verfügung. Die Auslosung tauscht nur die Person, die im Finale A ist. Alternation tauscht, wer am Ende der Runde reagiert. Beide Faktoren lassen sich getrennt schalten, verändern aber die Verteilung des letzten Zuges gemeinsam.

**3.840 neue vollständige Engine-Trajektorien** mit je 32 frischen, unabhängigen Seedblöcken für fünf feste Deckpaarungen, gespiegeltem Start, wechselndem physischem Sitz und beiden fairen Botstilen. Pro Block und Start wurden beide gleich wahrscheinlichen Finalzuteilungen exakt simuliert und je zur Hälfte gewichtet. Jede Tabellenzelle entspricht damit **320 vergleichbar gewichteten Partien je Botstil**, insgesamt 2.560 Vergleichseinheiten über alle Zellen. Halbe Zählwerte kommen aus dieser exakten Gewichtung. Ein Seedblock ist die Einheit für Unsicherheit, nicht jede Trajektorie. Je Botstil wurden 4.000 gepaarte Bootstrap-Stichproben über ganze Blöcke gezogen, nach Paarung geschichtet. Deskriptive 95-%-Bänder dienen der Einordnung und sind für Mehrfachvergleiche nicht korrigiert. Historische Partien wurden nicht gepoolt. [Forschungsprotokoll v2](PROTOCOL.md) · [Frühere Botprüfung](2026-12-27-combo-agent.md)

## Reguläre Ruhmwertung

S/R/N und Punktquote beziehen sich auf den Starter von Runde 1. Für die Punktquote zählt ein Remis als halber Punkt. Die Siegquote unter entschiedenen Partien hat ausschließlich S + N als Nenner. Ein Comeback bedeutet, nach Runde 2 im Rückstand zu liegen und die Partie zu gewinnen.

| Botstil | Variante | S/R/N des Startenden | Punktquote % | Siege bei Entscheidungen % | Remis % | Comebacks / Rückstände |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Normal | Standard | 128/96/96 | 55,0 | 57,1 | 30,0 | 3/221 |
| Normal | Finalstart ausgelost | 113/89,5/117,5 | 49,3 | 49,0 | 28,0 | 2/221 |
| Normal | Nur strikte Alternation | 93/79/148 | 41,4 | 38,6 | 24,7 | 7/221 |
| Normal | Auslosung + strikte Alternation | 114,5/86,5/119 | 49,3 | 49,0 | 27,0 | 5,5/221 |
| Taktik | Standard | 128/96/96 | 55,0 | 57,1 | 30,0 | 2/210 |
| Taktik | Finalstart ausgelost | 113/100,5/106,5 | 51,0 | 51,5 | 31,4 | 3/210 |
| Taktik | Nur strikte Alternation | 89/92/139 | 42,2 | 39,0 | 28,8 | 3/210 |
| Taktik | Auslosung + strikte Alternation | 113,5/96,5/110 | 50,5 | 50,8 | 30,2 | 3/210 |

Bei **reiner Alternation** sinkt die Punktquote des ursprünglichen Startspielers von 55,0 % auf 41,4 % bzw. 42,2 %. Die letzte Aktion wandert systematisch zur anderen Person. In **beiden ausgelosten Varianten** liegt die Quote gesamt bei 49,3–51,0 %. Der zuvor verlangte Gewinn von mindestens 5 Prozentpunkten beim Abstand zu 50 % wird in keiner der beiden erreicht. Die gepaarten Bänder zum Abstandsgewinn bei alleiniger Auslosung reichen bei Normal von −2,3 bis +6,8 Punkten und bei Taktik von −0,9 bis +5,5 Punkten.

### Haupteffekte und Wechselwirkung

Prozentpunkte mit 95-%-Seedblockband. Die Haupteffekte mitteln über den jeweils anderen Faktor. Die Wechselwirkung ist die Differenz zwischen dem Effekt der Auslosung unter strikter und unter heutiger Reihenfolge.

| Botstil | Kontrast | Startpunktquote | Startsieg bei Entscheidung | Remis |
| --- | --- | ---: | ---: | ---: |
| Normal | Nur Auslosung gegen Standard | -5,7 [-7,2 bis -4,2] | -8,1 [-10,6 bis -5,8] | -2,0 [-4,8 bis 0,8] |
| Normal | Nur Alternation gegen Standard | -13,6 [-16,1 bis -10,9] | -18,6 [-22,7 bis -14,7] | -5,3 [-10,9 bis 0,0] |
| Normal | Beides gegen Standard | -5,7 [-7,7 bis -3,7] | -8,1 [-11,3 bis -5,1] | -3,0 [-7,5 bis 1,6] |
| Normal | Durchschnittseffekt Auslosung | 1,1 [0,0 bis 2,2] | 1,2 [-0,4 bis 2,7] | 0,2 [-1,9 bis 2,3] |
| Normal | Durchschnittseffekt Alternation | -6,8 [-8,6 bis -5,0] | -9,3 [-12,0 bis -6,8] | -3,1 [-7,4 bis 1,0] |
| Normal | Wechselwirkung | 13,6 [11,5 bis 15,8] | 18,6 [15,2 bis 22,2] | 4,4 [0,3 bis 8,6] |
| Taktik | Nur Auslosung gegen Standard | -4,0 [-5,6 bis -2,4] | -5,7 [-8,0 bis -3,5] | 1,4 [-1,4 bis 4,2] |
| Taktik | Nur Alternation gegen Standard | -12,8 [-15,9 bis -9,8] | -18,1 [-22,9 bis -13,7] | -1,3 [-5,9 bis 3,8] |
| Taktik | Beides gegen Standard | -4,5 [-7,0 bis -2,1] | -6,4 [-10,1 bis -3,0] | 0,2 [-4,1 bis 4,4] |
| Taktik | Durchschnittseffekt Auslosung | 2,2 [1,1 bis 3,4] | 3,0 [1,4 bis 4,8] | 1,4 [-0,6 bis 3,5] |
| Taktik | Durchschnittseffekt Alternation | -6,6 [-8,9 bis -4,6] | -9,4 [-12,9 bis -6,4] | -1,3 [-4,8 bis 2,4] |
| Taktik | Wechselwirkung | 12,3 [10,1 bis 14,6] | 17,4 [13,9 bis 21,2] | 0,0 [-4,2 bis 4,1] |

Ohne Alternation wirkt das Los gegen den Vorteil des ursprünglichen Startenden. Bei strikter Alternation wirkt es in die andere Richtung und mildert deren Nachteil. Die Wechselwirkung von rund 12 bis 14 Punkten erklärt, warum der gemittelte Auslosungseffekt allein wenig aussagt.

### Deckfamilien

Punktquote des ursprünglichen Startspielers in Prozent. Die vollständigen Aggregate enthalten auch die aus Decksicht orientierten S/R/N und gepaarte Bänder.

| Botstil | Deckpaarung | Standard | Auslosung | Alternation | Beides |
| --- | --- | ---: | ---: | ---: | ---: |
| Normal | Pakt · Test 2 / Bewegliche Front | 60,9 | 50,8 | 43,8 | 51,6 |
| Normal | Deckung und Ausweg / Kontrolle · Test 5 | 47,7 | 45,3 | 41,4 | 43,8 |
| Normal | Ortsdruck / Handel und Spuk | 53,9 | 50,4 | 42,2 | 51,6 |
| Normal | Krone und vier Adler / Versteck und Schutz | 56,3 | 48,8 | 38,3 | 48,8 |
| Normal | Reise · Test 4 / Position · Test 3 | 56,3 | 51,2 | 41,4 | 50,8 |
| Taktik | Pakt · Test 2 / Bewegliche Front | 50,0 | 45,3 | 37,5 | 45,3 |
| Taktik | Deckung und Ausweg / Kontrolle · Test 5 | 52,3 | 52,3 | 43,0 | 52,3 |
| Taktik | Ortsdruck / Handel und Spuk | 55,5 | 53,5 | 43,8 | 52,0 |
| Taktik | Krone und vier Adler / Versteck und Schutz | 56,3 | 49,6 | 37,5 | 48,4 |
| Taktik | Reise · Test 4 / Position · Test 3 | 60,9 | 54,3 | 49,2 | 54,7 |

Die reine Auslosung bewegt Wiederherstellung gegen Schutz bei beiden Policies nahe an 50 %. Pakt gegen Mobilität reagiert unterschiedlich auf die Policy: Normal geht von 60,9 % auf 50,8 %, Taktik von 50,0 % auf 45,3 %. Gegen die Kontrollliste bleibt bei Normal mit Auslosung ein Nachteil für den ursprünglichen Starter. Eine ausgeglichene Gesamtquote gleicht einzelne Paarungen nicht automatisch an.

### Schlussaktion und Comebacks

Für die Schlussaktion wurde derselbe unmittelbar erreichbare Brettzustand einmal mit dem gewählten Zug und einmal mit dem legalen Pass bewertet. „Besser“ und „schlechter“ beziehen sich auf Sieg, Remis oder Niederlage aus Sicht der letzten Person. Der Vergleich misst den Wert der ausgeführten Aktion gegenüber Passen in genau diesem Zustand, keinen isolierten Kausaleffekt des Sitzes und keine Bewertung aller alternativen Züge.

| Botstil | Variante | Starter ist Schlussakteur | Punktquote Schlussakteur % | Anderer Ausgang als Pass | Besser | Schlechter | Mindestens ein Ort mit anderer Führung |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Normal | Standard | 320/320 | 55,0 | 145 | 145 | 0 | 274 |
| Normal | Finalstart ausgelost | 160/320 | 55,7 | 137 | 136,5 | 0,5 | 275 |
| Normal | Nur strikte Alternation | 0/320 | 58,6 | 119 | 118 | 1 | 265 |
| Normal | Auslosung + strikte Alternation | 160/320 | 57,9 | 124,5 | 124 | 0,5 | 262,5 |
| Taktik | Standard | 320/320 | 55,0 | 139 | 139 | 0 | 272 |
| Taktik | Finalstart ausgelost | 160/320 | 54,0 | 134,5 | 134 | 0,5 | 272,5 |
| Taktik | Nur strikte Alternation | 0/320 | 57,8 | 112 | 112 | 0 | 257 |
| Taktik | Auslosung + strikte Alternation | 160/320 | 58,4 | 111 | 111 | 0 | 256,5 |

Strikte Zugfolge und die Kombination lassen den letzten Zug in diesen Botpartien seltener das Ergebnis gegenüber Passen verbessern. Mit alleiniger Auslosung ist der Unterschied klein und die gepaarten Bänder schließen null ein. Ob Menschen die verbleibenden Schlusszüge als faire Reaktion oder als zu wertvoll erleben, bleibt offen.

| Botstil | Variante | Sieg bei −1 | Sieg bei −2 | Sieg bei ≤−3 | Remis nach beliebigem Rückstand | Siege nach Rückstand mit Tiebreaker |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Normal | Standard | 3/164 | 0/49 | 0/8 | 38/221 | 9/221 |
| Normal | Finalstart ausgelost | 2/164 | 0/49 | 0/8 | 37/221 | 8/221 |
| Normal | Nur strikte Alternation | 7/164 | 0/49 | 0/8 | 32/221 | 10/221 |
| Normal | Auslosung + strikte Alternation | 5,5/164 | 0/49 | 0/8 | 37,5/221 | 11,5/221 |
| Taktik | Standard | 2/164 | 0/41 | 0/5 | 36/210 | 13/210 |
| Taktik | Finalstart ausgelost | 3/164 | 0/41 | 0/5 | 38/210 | 12,5/210 |
| Taktik | Nur strikte Alternation | 3/164 | 0/41 | 0/5 | 34/210 | 11/210 |
| Taktik | Auslosung + strikte Alternation | 3/164 | 0/41 | 0/5 | 38,5/210 | 11,5/210 |

Die Rückstände werden nach der bestätigten Wertung von Runde 2 gemessen. Es gibt nur einen potenziellen Aufholenden je Partie. Keine getestete Variante erzielte einen Sieg aus einem Rückstand von mindestens zwei Ruhmpunkten. Kleine Anstiege bei −1 beruhen auf wenigen gewichteten Erfolgen.

### Optionaler gedeckelter Tiebreaker

Gleiche Zugtrajektorien. Bei Ruhmgleichstand zählt die Summe der auf ±2 gekappten Stimmenabstände aller drei Orte über alle abgeschlossenen Runden. Ein vorheriger Ruhmsieg kann sich dadurch nicht ändern. Beide fairen Bots wurden mit ihrer unveränderten Bewertungsfunktion getestet. Ein menschlicher Spieler könnte seine Strategie an den eingeschalteten Tiebreaker anpassen.

| Botstil | Variante | Remis aus 320: aus → an | Aufgelöste Remis | Startpunktquote %: aus → an |
| --- | --- | ---: | ---: | ---: |
| Normal | Standard | 96 → 33 | 63 | 55,0 → 52,7 |
| Normal | Finalstart ausgelost | 89,5 → 34,5 | 55 | 49,3 → 48,4 |
| Normal | Nur strikte Alternation | 79 → 32 | 47 | 41,4 → 43,8 |
| Normal | Auslosung + strikte Alternation | 86,5 → 33,5 | 53 | 49,3 → 49,5 |
| Taktik | Standard | 96 → 38 | 58 | 55,0 → 54,7 |
| Taktik | Finalstart ausgelost | 100,5 → 42,5 | 58 | 51,0 → 51,8 |
| Taktik | Nur strikte Alternation | 92 → 41 | 51 | 42,2 → 43,9 |
| Taktik | Auslosung + strikte Alternation | 96,5 → 38,5 | 58 | 50,5 → 51,8 |

## Prüfung, Reproduktion und Entscheidung

Alle 3.840 Duelle prüften legale Aktionen, tatsächliche Rundeneröffnung und Schlussakteur, achtzehn reguläre Züge, Figurenlimit, Wertung und drei Bestätigungen. 24 zusätzliche Standardverläufe verglichen die Sandbox mit der unveränderten Engine. 24 gepaarte vollständige Verläufe mit Tiebreaker an und aus verglichen exakte Züge und Ruhm. Sechs Passpartien bestätigten Endremis und Grenzfälle. Sechs weitere legale Farnfälle im Finale prüften die Wahl, ohne eine Extra-Aktion zu verbrauchen. 48 gezielte Änderungen unbekannter Hand-, Stapel- und Brettdaten sowie vier Änderungen der noch nicht sichtbaren Finalzuteilung ließen beide Policies bei gleicher Beobachtung gleich entscheiden. Die Varianten wurden im lokalen Forschungsläufer geprüft. In der unveränderten Werkstatt-Browservorschau lief ein Standardduell vom regulären Einstieg über drei Rundenbestätigungen bis zum sichtbaren Ergebnis. Es gab keinen Browserlauf der Sandboxvarianten und keinen Live-Abruf.

Der Hauptlauf dauerte **55,2 s Wandzeit** und **195 CPU-s**. Ein Wiederanlauf reproduzierte den Ergebnisfingerabdruck mit **3.840 Cache-Treffern** und **0 neuen Spielen**. Der Bericht beschreibt die fünf untersuchten Paarungen und die beiden automatischen Policies. Die Abhängigkeit vom letzten Zug lässt sich im direkten Vergleich gut erkennen. Die praktische Überlegenheit einer neuen Regel und menschliche Spielspannung bleiben offen. Die Daten sprechen dafür, bei einem manuellen Vergleich nur die Finalauslosung zu ändern und das aktuelle Muster als Referenz zu behalten.
