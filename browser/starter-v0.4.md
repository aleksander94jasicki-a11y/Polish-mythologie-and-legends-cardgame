# Grundspiel 0.4 · Ortskarten und Begriffe

## Startaufbau

Die [Starterliste v0.4](starter-v0.4.js) ist die Quelle des Browser-Spiels. Jeder Starter bringt seine zehn Handkarten und drei eigene Ortskarten. Die Ortskarten bleiben beim Mischen der normalen Ziehstapel draußen.

Zu Beginn kommen die Ortskarten der tatsächlich gespielten Starter in einen gemeinsamen Pool. Gleiche Karten-IDs werden vor dem Mischen zusammengelegt. Drei verschiedene Orte werden offen gezogen und bleiben bis zum Partieende. Bei einem Duell tragen Kraków und Warszawa jeweils drei unterschiedliche Karten zum Pool bei. Auch ein Brett mit drei Orten aus derselben Sammlung ist möglich.

Zu dritt würde eine Sammlung bei doppelten Losen durch die zusätzliche Kopie ihres Starters bevorzugt. Deshalb gibt es je Ort ein Los. Zu viert spielen beide Teams mit beiden Startern und nutzen denselben Pool. Spielen alle mit demselben Starter, sind dessen drei Orte die gesamte Auswahl. Die Ortskarten gehören nach dem Aufdecken allen gemeinsam.

| Starter | Ortskarte | Automatischer Auslöser | Regel auf Sagenseite |
|---|---|---|---|
| Kraków i okolice | Grota Łokietka | Eine Figur ist hier verborgen. | Jede verborgene, hörbare Figur zählt doppelt. |
| Kraków i okolice | Karczma „Rzym” | Hier wird ein Vertrag geschlossen. | Die einzige Figur einer Seite zählt doppelt, solange sie hörbar ist. |
| Kraków i okolice | Wieża mariacka | Der Ruf bricht hier ab oder ein Basiliskenblick lässt hier eine Figur verstummen. | Pro Seite zählt höchstens eine Stimme. |
| Warszawa i Urzecze | Piwnica Bazyliszka | Ein Basiliskenblick lässt hier eine Figur verstummen. | Jede Seite mit mindestens einer hörbaren verborgenen Figur oder einer hörbaren Figur mit Spiegel erhält genau eine zusätzliche Stimme. |
| Warszawa i Urzecze | Lochy pałacu Ostrogskich | Hörbare Figuren mindestens zweier Seiten stehen hier. | Jede Seite mit mindestens zwei hörbaren Figuren erhält eine zusätzliche Stimme. |
| Warszawa i Urzecze | Brzeg Wisły | Eine Figur wird hierher bewegt. | Hier zählen nur hörbare Figuren, die seit ihrem Ausspielen an diesem Ort stehen. |

„Sage erzählen“ kann weiterhin jede Seite an einem eigenen besetzten Ort verwenden. Eine Sage bleibt gewendet. Figuren und zugehörige Zustände verschwinden nach der Wertung, gesammelter Ruhm bleibt. Unentschiedene Orte geben keinen Ruhm. Die [Starterrezepte und Kernregeln aus v0.3](starter-v0.3.md) gelten mit dem oben beschriebenen neuen Ortsaufbau weiter.

Die Warschauer Motive sind Spieldeutungen der Überlieferungen zu Basilisk, goldener Ente und Meerjungfrau. [Muzeum Warszawy](https://muzeumwarszawy.pl/edukacja-online/legendy/)

## Glossar

- **Verstummt**. Die Figur bleibt am Ort und gibt null Stimmen.
- **Verborgen oder versteckt**. Die Gegenseite kann die Figur nicht direkt als Ziel wählen. Die Figur zählt normal, wenn sie hörbar ist und die Ortsregel es erlaubt.
- **Hörbar**. Die Figur ist nicht verstummt. Im Wirtshaus braucht eine Seite für den Bonus exakt eine Figur, die hörbar sein muss. Eine zweite stumme Figur verhindert den Bonus ebenfalls.
- **Stimme und Ruhm**. Stimmen bestimmen die Mehrheit an einem Ort. Wer einen Ort allein gewinnt, bekommt einen Ruhm. Wer nach drei Runden mehr Ruhm hat, gewinnt die Partie.
- **Alltagsseite und Sagenseite**. Ein Ort startet auf seiner Alltagsseite. Beim Wenden wird seine Zusatzregel für alle aktiv.

## Prüfung

`node browser/playtest.cjs` prüft die sechs Orte, verlegte alte Orte, Wechselwirkungen mit Figuren und Ausrüstung, Mehrspielerpartien und die Ziehung. Mit den alten drei Orten lieferte dieselbe Regelsimulation dieselben 480 Ergebnisse wie in v0.3.

Von 6.000 gesetzten Ortsziehungen enthielten 311 keinen, 2.696 einen, 2.659 zwei und 334 drei Krakauer Orte. Alle 20 Dreierkombinationen kamen vor. Der Erwartungswert ist bei sechs gleichberechtigten Losen 1,5 je Sammlung. Gemessen wurden 1,5027 Krakauer und 1,4973 Warschauer Orte pro Partie.

| 480 Partien, Seeds 101–220 | Kraków gewinnt | Warszawa gewinnt | Remis |
|---|---:|---:|---:|
| Altes festes Brett | 138 | 144 | 198 |
| Neues gemischtes Brett | 117 | 159 | 204 |

Jeder Seed wurde mit beiden Eröffnungsseiten und beiden Starterzuordnungen zu den Sitzen gespielt. Die neuen Ortsregeln gehen in die normale Stimmenbewertung des Bots ein. In der ersten Fassung dominierten freie Bewegungen und zusätzliche sichtbare Stimmen zu stark. Die endgültige Fassung belohnt im Keller hörbare Figuren mit Spiegel oder Versteck und gibt angereisten Figuren auf der Sagenseite des Ufers keine Stimme. Trotz fairer Ziehung bleibt in dieser Stichprobe ein Vorteil für Warszawa. Menschlicher Spielspaß und Balance sind weiter offen.
