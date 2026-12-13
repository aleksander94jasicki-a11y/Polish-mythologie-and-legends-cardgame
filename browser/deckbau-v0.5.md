# Podania 0.5 · Spielpläne und eigene Decks

## Deck bauen

Unter **Deck bauen und speichern** wählst du beliebig aus Kraków und Warszawa. Ein eigenes Deck hat **10 Handkarten**, davon **mindestens 7 Figuren**, **höchstens 2 Exemplare pro Motiv** und **3 verschiedene Ortskarten**. Die Orte liegen separat und gehen wie in [0.4](starter-v0.4.md) in den gemeinsamen Pool. Die beiden historischen Starter behalten ihre Stückzahlen und können direkt gespielt werden. Wer einen kopiert, passt vor dem Speichern gegebenenfalls die Kopienzahl an.

Ein gespeichertes Deck lässt sich öffnen, ändern und erneut speichern. Kopiere ein **Testrezept**, wenn du mit einer fertigen Mischung beginnen möchtest. Oben lässt sich für jeden Sitz und im Solospiel auch für den Gegner ein Deck wählen. Die Auswahl gilt ab **Neue Partie**. Der Speicher umfasst bis zu 20 Decks in diesem Browserprofil. Beim Löschen der Website-Daten gehen die Decks verloren. Es gibt keine Synchronisation zwischen Geräten.

## Fünf frei kombinierbare Testrezepte

Die [Rezepte mit stabilen Karten-IDs und Stückzahlen](rezepte-v0.5.js) sind auch im Spiel auswählbar. Jeder Name beschreibt einen Spielplan, keine Klasse. Alle Ziele und Zustände funktionieren mit passenden Karten aus beiden Sammlungen.

| Plan | Beispiel in zwei Aktionen | Erwartet brauchbar gegen | Erwartet schwierig gegen |
|---|---|---|---|
| Ortsdruck | Lajkonik sichert eine leere Position. Der Wächter von Krzywe Koło kann danach gegnerische Verstecke am gewählten Ort aufdecken. | Versteck und Schutz, wenn der Wächter den Höhlenbonus aufhebt. | Bewegung, wenn der Gegner die anvisierte Mehrheit verlagert. |
| Bewegliche Front | Erst eine Figur platzieren. Wars kann sie beim Eintritt weiterziehen lassen. Alternativ bewegt Nurt Wisły eine vorhandene Figur und stärkt sie. | Pakt, indem du die umkämpfte Position aufgibst und andernorts gewinnst. | Versteck und Schutz, wenn eine einzelne verborgene Figur bereits zwei Stimmen hat. |
| Versteck und Schutz | Erst eine Figur setzen. Sawa kommt dazu und verbirgt sie. Rękawka ist eine alternative zweite Aktion zum Stärken einer bereits verborgenen Figur. | Gezielte Störung, wenn Verbergen die direkte Zielwahl verhindert. | Ortsdruck mit Flächenaufdeckung. |
| Gezielte Störung | Hejnalista sperrt einen Ausgang. Danach kann Bazyliszek eine sichtbare gegnerische Figur verstummen lassen. | Ortsdruck, der sich auf eine hörbare Figur stützt. | Versteck und Schutz sowie der Spiegel gegen den Blick. |
| Riskanter Pakt | Czart sicher als Figur ausspielen oder die oberste Karte aufdecken. Bei einer Fertigkeit zählt er hörbar mit insgesamt drei Stimmen. Bei einer anderen Karte verstummt er. Jadwiga kann ihn als zweite Aktion wieder hörbar machen. | Ortsdruck, wenn der Pakt eine knappe Mehrheit kippt. | Bewegliche Front, die den Paktort umspielt oder einen Ausgang sperrt. |

Der Czart zieht die aufgedeckte Karte in beiden Fällen. Ohne Karte im Stapel gibt es nur die sichere Wahl. Der Gegner sieht die aufgedeckte Karte im Protokoll und kann auf die neue Position reagieren. Ein gewonnener Ort bringt weiterhin je einen Ruhm. Andere Effekte wie Lajkonik geben planbar eine Zusatzstimme. Zusatzstimmen gelten bis Rundenende und nur für hörbare, am Ort zählende Figuren. Ortsboni verdoppeln die jeweilige Grundstimme. Wer Bonusstimmen am Ufer oder am Turm einsetzen will, muss die Ortsregel beachten.

### Vorlagen der Motive

Die neuen Karten greifen unter anderem Krakauer Stadtbräuche und Warschauer Sagen auf. Der Wächter von Krzywe Koło ist als eigene Spielfigur aus dem Schauplatz der Basiliskensage entwickelt. [Muzeum Warszawy](https://muzeumwarszawy.pl/edukacja-online/legendy/), [Muzeum Krakowa zum Lajkonik](https://muzeumkrakowa.pl/pochod-lajkonika-1)

## Tests

`node browser/playtest.cjs` führt die Regelfälle aus 0.4, gezielte Tests für sichere und riskante Paktwahl, Konter, Bewegung, Schutz, Deckvalidierung, individuelle Teams und den Vergleich der Rezepte aus. Die alten Starter ergaben bei erneuter identischer 0.4-Stichprobe dieselben 117/159/204 Ergebnisse. Der Bot bewertet derzeit die unmittelbar erzielbaren Mehrheiten, Figurenstimmen und Handgröße. Beim Pakt mittelt er über den verbleibenden Kartenmix, ohne die oberste Karte vor der Entscheidung anzusehen.

Für jede der 21 Paarungen aus fünf Rezepten und zwei Startern wurden 120 Partien mit Seeds 101–130, beiden Eröffnungsseiten und beiden Sitzzuordnungen gespielt.

| Paarung der Rezepte | Sieg links | Sieg rechts | Remis |
|---|---:|---:|---:|
| Ortsdruck · Bewegliche Front | 10 | 65 | 45 |
| Ortsdruck · Versteck und Schutz | 32 | 21 | 67 |
| Ortsdruck · Gezielte Störung | 13 | 64 | 43 |
| Ortsdruck · Riskanter Pakt | 23 | 29 | 68 |
| Bewegliche Front · Versteck und Schutz | 24 | 31 | 65 |
| Bewegliche Front · Gezielte Störung | 32 | 36 | 52 |
| Bewegliche Front · Riskanter Pakt | 57 | 18 | 45 |
| Versteck und Schutz · Gezielte Störung | 37 | 29 | 54 |
| Versteck und Schutz · Riskanter Pakt | 29 | 31 | 60 |
| Gezielte Störung · Riskanter Pakt | 48 | 30 | 42 |

Der Pakt-Bot ging in einer weiteren Stichprobe von 360 Partien 28-mal ins Risiko (26 Treffer und 2 Fehlschläge) und spielte den Czart 628-mal sicher. Das zeigt die Auswahlstrategie des Bots. In einem Zug mit unbekannter Spitze hängt die Trefferchance vom Anteil der Fertigkeiten im verbleibenden Stapel ab. Die zwei Aktionen pro Runde reichen für die Kombinationen oben. Eine Kette aus zwei Figuren und einer zusätzlichen Fertigkeit passt ohne Hilfe aus früheren Zügen nicht in dieselbe Runde. Ob diese Grenze auf Dauer den richtigen Spielraum gibt und welche Decks sich für Menschen abwechslungsreich anfühlen, bleibt offen.
