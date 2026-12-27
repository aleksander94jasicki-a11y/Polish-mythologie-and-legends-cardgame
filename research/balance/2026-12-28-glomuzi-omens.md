# Podania · Glomuzi, Friedens- und Kriegszeichen

## Spielregel im lokalen Pilot

Thietmar berichtet für Glomuzi von Getreide und Eicheln als Friedenszeichen sowie Blut und Asche als Kriegszeichen. Die spielbaren Bedingungen und Belohnungen sind für Podania entworfen. [Thietmar, Chronicon I.3](https://fornmed.se/kallor/verk/thietmar/#:~:text=Glomuzi%20est%20fons)

Die Quelle erwacht weiterhin durch eine freiwillige Ankunft aus einem Nachbarort neben einer hörbaren sichtbaren gegnerischen Figur. Danach ersetzt ein angekündigtes Orakel den bisherigen Bonus für eine einzelne gereiste Figur. Jede Ankündigung kostet eine reguläre Aktion und lässt dem Gegner mindestens einen regulären Gegenzug. Sie setzt auf beiden Seiten mindestens eine hörbare sichtbare Figur voraus. Im Finale endet die Möglichkeit zur Ankündigung.

- **Frieden** ist bei einem Stimmenabstand von höchstens eins möglich. Hält der Abstand bis zur Wertung und bleiben beide Seiten sichtbar und hörbar, zieht der Ansagende in der nächsten Runde eine zusätzliche Karte. Zudem bekommt seine erste neu gespielte offene hörbare Figur an der Quelle in dieser Runde Blickschutz.
- **Krieg** ist aus einem echten örtlichen Stimmenrückstand möglich. Der Ansagende muss daraus bis zur Wertung eine Führung machen. Die andere Seite muss noch sichtbar und hörbar vertreten sein. Gelingt das, zieht der Ansagende nächste Runde zwei zusätzliche Karten. Rückstand allein, Rückzug der Gegenseite oder bloßes Gleichziehen bringen keinen Ertrag.
- Die Ankündigung und der Gegenzug sind offen auf dem Brett zu sehen. Auf Reisen, Verstummen, Ortsveto und neue Figuren kann die Gegenseite normal zurückgreifen. Das letzte erfüllte Zeichen bleibt als Ortsstadium bestehen. Unterdrückung pausiert die Wirkung, ohne das Stadium zu löschen. Ausgezahlt wird nach normalem Nachzug aus dem verbleibenden Stapel. Bereits verdienter Ruhm bleibt bestehen.

## Messung

Der Versuchsplan legte vorab 24 unabhängige Seedblöcke fest. Zwei Deckpaarungen mit denselben drei Orten, gespiegelter Start, faire Normal- und Taktikpolitik und beide Arme ergeben 384 vollständige Langpartien (192 je Arm). In beiden Armen gelten zehn Runden, vier Startkarten, zwei Basisnachzüge, drei Aktionen und höchstens zwei direkt gelegte Figuren pro Runde. Der Versuchsbot berücksichtigt die angekündigte, öffentlich beurteilbare Belohnung mit einem kleinen Wert. Er liest dazu weder die gegnerische Hand noch die tatsächliche Stapelreihenfolge. Gewicht und Regeln wurden nach dem Lauf nicht angepasst. Rund 35,5 s Wandzeit und 38,0 CPU-s. Die Begleitdaten enthalten gepaarte 95%-Bootstrapbänder über Seedblöcke je Paarung und Politik.

| Deck 1 gegen Deck 2 | Bot | Original S/R/N | Pilot S/R/N |
|---|---|---:|---:|
| Reise gegen Schutz | Normal | 33/5/10 | 29/8/11 |
| Pakt gegen Störung | Normal | 20/5/23 | 18/8/22 |
| Reise gegen Schutz | Taktik | 28/6/14 | 32/6/10 |
| Pakt gegen Störung | Taktik | 18/6/24 | 15/8/25 |

| Kennzahl | Original | Pilot |
|---|---:|---:|
| Quelle erwacht | 135/192 | 108/192 |
| Remis | 22/192 | 30/192 |
| Punktquote des Startplatzes, Remis halb | 89/192 | 82/192 |
| Führung nach Runde 5 bis zum Sieg gehalten | 117/156 | 110/156 |
| Sieg aus mindestens zwei Ruhm Rückstand nach Runde 5 | 7/90 | 6/84 |
| Sieg aus mindestens zwei Ruhm Rückstand nach Runde 8 | 1/99 | 2/110 |

92 Züge boten mindestens eine Prophezeiung. Frieden war 76-mal verfügbar und wurde 49-mal gewählt. Krieg war 30-mal verfügbar und wurde zweimal gewählt. Die Fenster können sich überschneiden. Auf alle 51 Ankündigungen folgte ein regulärer Gegenzug. 19 Friedenszeichen und kein Kriegszeichen erfüllten sich. Es wurden 19 Bonuskarten gezogen, 13 Blickschutzeffekte ausgelöst. Bei 26 Ankündigungen fehlte die sichtbare hörbare Präsenz bei der Wertung, bei fünf der nötige Stimmenabstand und bei einer griff Unterdrückung. Diese Abbrüche belegen Gegenmöglichkeiten, nicht die Absicht hinter einem Botzug.

Zwei Botentscheidungen zum Krieg reichen nicht für eine Aussage über den Zweig. Der einzige engere Richtungsbefund für die Startpunktquote lag bei Taktikbot, Reise gegen Schutz (−8,3 Prozentpunkte, gepaartes Band −15,6 bis −1,0). Die übrigen Paarungen und die geringe Zahl tiefer Aufholsiege liefern keine Grundlage für einen allgemeinen Balancegewinn. Die Ergebnisse vergleichen das Gesamtpaket einschließlich des ersetzten Reisebonus. Sie isolieren nicht den einzelnen Anteil von Ereigniskosten, Auszahlung und verändertem Ortsanreiz. Keine menschlichen Testdaten.

## Geprüfte Bedienung

14 deterministische Enginefälle prüfen Aktivierung, beide Zweige, illegale oder verdeckte Ankündigungen, Gegenzugfenster, vollständige Auszahlung, leerer Stapel, Schutz, Unterdrückung, Stufenpersistenz und die Informationsgrenze der beiden Bots. Das Kriegszeichen wurde in einem gezielten legalen Spielzug erfüllt, obwohl es in der Stichprobe selten gewählt wurde.

Die lokale Vorschau über den Werkstatt-Einstieg zeigte beide Angebote im selben erreichbaren Zustand. Im Friedenspfad wurde vor dem Gegenzug gespeichert, neu geladen und die Partie mit verdeckter Hand fortgesetzt. Durch freiwilliges Wegreisen entfiel die Auszahlung. Das erwachte Stadium blieb in der nächsten Runde bestehen. Der Kriegszweig wechselte sichtbar auf das vorhandene Bild mit rotem Wasser. Bei 390 CSS-Pixeln waren Stellung und Reaktionsfrist in Deutsch, Englisch, Polnisch und Persisch inklusive RTL lesbar, ohne horizontalen Überstand. Die Veröffentlichungsfassung ist von diesem Pilot getrennt.
