# Podania 0.6 · Torwache, Patt und Ortswette

## Acht neue Karten

| Kraków i okolice | Einsatz |
|---|---|
| Smok Wawelski | Vertreibt eine sichtbare gegnerische Figur an einen leeren, offenen Ort. |
| Klucz Bramy Floriańskiej | Sperrt den Zuzug zu einer eigenen Position. Direkte Auslage bleibt möglich. |
| Stopka królowej Jadwigi | Macht eine stumme Figur wieder hörbar oder schützt eine hörbare Figur vor einem Basiliskenblick. |
| Uczeń Twardowskiego | Kann offen auf die eigene Ortsmehrheit wetten. |

| Warszawa i Urzecze | Einsatz |
|---|---|
| Kamień z Krzywego Koła | Schützt eine Figur vor gegnerischer Bewegung. Die eigene Reise bleibt möglich. |
| Wiosło flisaka | Überwindet eine Ausgangssperre für eine eigene Figur. Eine Zuzugssperre bleibt wirksam. |
| Umowa z rybakiem | Zieht eine Karte. Bei geteilter Führung darf die eigene Figur zusätzlich wegziehen. |
| Kramarz z Rynku | Zieht nach Eintritt eine Karte, wenn damit eine geteilte Führung entsteht oder bestehen bleibt. |

Der Waweldrache und Jadwigas Fußspur knüpfen an Krakauer Erzählungen an. Der Schlüssel, der Lehrling und der Händler sind Spieldeutungen. Ruder und Fischer greifen die Warschauer Weichselmotive auf. [Stadt Kraków zum Waweldrachen](https://krakow.pl/instcbi/277531/inst/109885/2721/Smok-wawelski.html), [Jadwigas Fußspursage](https://krakow.travel/artykul/110/legenda-o-stopce-krolowej-jadwigi), [Muzeum Warszawy](https://muzeumwarszawy.pl/edukacja-online/legendy/)

## Wie die Gegenoptionen zusammenspielen

- **Torwache und Gegenstoß.** Eine Figur besetzt einen Ort, der Schlüssel schließt ihn als zweite Aktion gegen Zuzug. Gegner können dort weiter Figuren direkt ausspielen. Stopka hält eine Figur hörbar, der Kamień schützt vor Vertreibung. Wiosło kontert eine Ausgangssperre, etwa wenn Hejnalista den Ruf abbricht.
- **Gleichstand und Aufbruch.** Kramarz kann ein Patt stehen lassen und die nächste Entscheidung mit einer zusätzlichen Karte vorbereiten. Umowa kann stattdessen eine Stimme aus einem geteilten Ort zu einem anderen verlagern. Der zurückgelassene Ort kann dabei an den Gegner gehen. Beim Patt gibt es weiterhin keinen Ruhm.
- **Offene Ortswette.** Uczeń hat beim sicheren Ausspielen und mit Wette dieselbe Grundstimme. Die Wette ist einmal pro Sitz und Runde möglich, ausschließlich in Runde 1 oder 2. Sie bleibt am Ort, auch wenn Uczeń fortzieht. Gewinnt dort die eigene Seite allein, zieht der wettende Sitz zu Beginn der nächsten Runde drei Karten. Bei Patt oder Niederlage zieht er eine. Ohne Wette sind es zwei. Der Stapel begrenzt wie bisher, wie viele Karten noch gezogen werden können.

Alle Effekte lassen sich in den zwei Aktionen pro Runde einsetzen. Die drei [zusätzlichen spielbaren Rezepte](rezepte-v0.6.js) sind mit den [fünf bisherigen Vorlagen](rezepte-v0.5.js) und den [Startern](starter-v0.4.md) frei kombinierbar. Eine Ortswette kann etwa auf Versteck oder Torwache setzen, statt den zufallsabhängigen Czart zu spielen.

## Deckcode

Im Deckeditor öffnet **Deckcode importieren oder exportieren** ein Textfeld. **Deckcode erzeugen** erstellt aus einem gültigen Entwurf den Code. **Deckcode laden** validiert ihn und öffnet die Liste als neuen Entwurf. Erst **Deck speichern** legt dafür eine neue lokale ID an. Vorhandene Decks und ihre IDs bleiben beim Import erhalten. Der Code enthält Deckname, Karten-IDs, Kopien und Orte. Er funktioniert ohne Konto und wird lokal gelesen.

## Vergleich

`node browser/playtest.cjs` prüft unter anderem gesperrte Ein- und Ausgänge, Ruder, Blickschutz, Kamień, Patt, die Abrechnung jeder Wettausgangsart und fehlerhafte Deckcodes. Die gespeicherten Daten aus 0.5 und die Startlisten sind kompatibel. Die alten v0.4-Regelfälle und der v0.5-Vergleich werden ebenfalls ausgeführt.

Die neue Variante vergleicht 24 Paarungen mit mindestens einem neuen Rezept in je 96 Spielen, Seeds 201–224, beide Eröffnungen und beide Sitzzuordnungen. Die Bots nutzen die gleiche Stimmenbewertung. Beim Czart rechnen sie mit den möglichen obersten Karten. Bei der Ortswette bewerten sie die derzeit sichtbare Mehrheitslage. Sie planen keine gegnerische Antwort voraus.

| Paarung | Linkes Deck eröffnet · Siege links/rechts/Remis | Rechtes Deck eröffnet · Siege links/rechts/Remis |
|---|---|---|
| Torwache und Gegenstoß · Bewegliche Front | 4 / 25 / 19 | 2 / 31 / 15 |
| Torwache und Gegenstoß · Gezielte Störung | 8 / 16 / 24 | 25 / 10 / 13 |
| Gleichstand und Aufbruch · Bewegliche Front | 13 / 12 / 23 | 16 / 10 / 22 |
| Gleichstand und Aufbruch · Offene Ortswette | 14 / 11 / 23 | 11 / 21 / 16 |
| Offene Ortswette · Bewegliche Front | 22 / 4 / 22 | 8 / 9 / 31 |
| Offene Ortswette · Gezielte Störung | 16 / 10 / 22 | 18 / 10 / 20 |

In dieser Stichprobe wurde die offene Wette **574**-mal gesetzt und **408**-mal übersprungen. Sie ging 310-mal auf und 264-mal schief. Der Czart wurde in denselben Paarungen 152-mal riskant und 826-mal sicher gespielt. Die Bedingungen sind unterschiedlich, und die Zahlen beschreiben diese Bots und Decks. Die Torwache kann einzelne Bewegungen zuverlässig verhindern, ihr Rezept verliert als Ganzes aber häufig gegen die Bewegliche Front. Ein Sieg des erwarteten Konters ist somit keine Regel. Remis und Startreihenfolge bleiben sichtbar. Die Spielbalance mit Menschen und der Langzeitspaß sind offen.

## Illustrationspriorität

1. `smok-wawelski` und `uczen-twardowskiego` für Vertreibung und die sichtbare Ortswette.
2. `klucz-florianski` und `wioslo-flisaka` als klar unterscheidbare Gegenmotive für Ein- und Ausgang.
3. `kramarz-z-rynku` und `umowa-z-rybakiem` für die beiden Patt-Entscheidungen.
4. `stopka-jadwigi` und `kamien-krzywego-kola` für die beiden Schutzarten.
