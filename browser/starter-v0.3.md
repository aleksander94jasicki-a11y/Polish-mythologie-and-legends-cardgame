# Grundspiel 0.3 · Kraków und Warszawa

Die [Regeln für die aktuelle Ortsziehung und den Orts-Pool in v0.4](starter-v0.4.md) stehen separat.

Die [versionierte Starterliste](starter-v0.3.js) ist zugleich die Quelle des Spiels. Jeder Starter hat zehn Karten. In beiden Decks kommen ausschließlich Karten der jeweiligen Sammlung vor. Die gemeinsamen Schauplätze sind Grota Łokietka, Karczma „Rzym” und Wieża mariacka. Jede Seite kann dort die Sage erzählen. Nach drei Runden gewinnt die Seite mit mehr Ruhm.

- **Kraków i okolice**. 3× Władysław Łokietek, 2× Pan Twardowski, 1× Hejnalista, 2× Szewczyk Skuba, 1× Pajęczyna und 1× Cyrograf. Die Krakauer drehen Orte früh und setzen auf Verbergen, Verträge und gesperrte Ausgänge. Skuba darf beim Ausspielen einen sichtbaren gegnerischen Basilisken am Ort an einen anderen Ort locken. Ein abgebrochener Hejnał sperrt auch diesen Weg. Skuba kann ohne Basilisken als Figur ausgespielt werden.
- **Warszawa i Urzecze**. 1× Bazyliszek, 2× Syrenka Warszawska, 5× Złota Kaczka und 2× Zwierciadło. Warszawa besetzt leere Orte mit der Ente und gewinnt dabei Karten nach. Syrenka zieht eine eigene Figur nach, solange ihr Ausgang frei ist. Der Spiegel kann auch ohne Basiliskenblick einen Ortswechsel ermöglichen. Die fünf Enten sind eine bewusste Wiederholung für diesen kleinen Testpool.

Im Botduell und am selben Gerät lässt sich der Starter für Sitz 1 umschalten. Zu viert hat jedes Team je einen Kraków- und einen Warszawa-Stapel. Zu dritt teilen sich Sitze 1 und 3 die Starterwahl, jeder spielt mit eigener Hand und eigener Wertung.

## Regelprüfung und Simulation

`node browser/playtest.cjs` prüft Spiegel, Basiliskenblick, Sage erzählen, Netz/Höhle, Ruf/Vertrag, Skubas Ziel und den gesperrten Ausgang, die Ente an leeren und besetzten Orten sowie Syrenkas Ruf. Dazu kommen sieben vollständige Dreier- bzw. Teampartien.

Die erste Fassung aus den Seeds 1–100 ergab 28 Kraków-Siege, 268 Warszawa-Siege und 104 Remis in 400 Partien. Der endgültige Starter spielt mit einem Basilisken und einer nachziehbaren Karte pro Ente an einem leeren Ort. Wir haben auch die anderen Kopienzahlen angepasst. Der Test misst die gemeinsame Wirkung dieser Änderungen.

| 480 Folgepartien, Seeds 101–220 | Kraków gewinnt | Warszawa gewinnt | Remis |
|---|---:|---:|---:|
| Kraków beginnt | 80 | 46 | 114 |
| Warszawa beginnt | 58 | 98 | 84 |
| Gesamt | 138 | 144 | 198 |

Pro Seed beide Startreihenfolgen und beide Zuordnungen der Starter zu den Sitzen. Beide Bots bewerten unmittelbar erzielbare Ortsmehrheiten, keine strategische Vorschau. Im Schnitt 41,25 % Remis. Beide Starter gewinnen häufiger, wenn sie beginnen. Keine Eröffnung ohne Figur und keine Pässe. Auf Handkarten pro Zug gerechnet fehlte bei 2.387 von 12.023 Kraków-Karten (19,9 %) und 2.043 von 13.292 Warszawa-Karten (15,4 %) ein legales Ziel. Das betrifft etwa Spiegel oder Netz zu Beginn einer leeren Runde und misst keine dauerhafte Unspielbarkeit. Menschlicher Spielspaß und längere Strategie bleiben zu prüfen.

## Zwei vollständige Duelle

### Seed 13, Kraków beginnt

Ruhm Kraków–Warszawa **2–4**.

```text
Sitz 1 · Pan Twardowski · Karczma „Rzym”
Sitz 2 · Bazyliszek · Karczma „Rzym” · Pan Twardowski (Sitz 1)
Sitz 1 · Szewczyk Skuba · Karczma „Rzym” · Bazyliszek (Sitz 2) → Grota Łokietka
Sitz 2 · Złota Kaczka · Karczma „Rzym”
Grota Łokietka · Ruhm für Seite 2
Karczma „Rzym” · Ruhm für Seite 2
Wieża mariacka · geteilt / leer
Sitz 2 · Złota Kaczka · Karczma „Rzym”
Sitz 1 · Władysław Łokietek · Grota Łokietka
Sitz 2 · Syrenka Warszawska · Wieża mariacka
Sitz 1 · Władysław Łokietek · Karczma „Rzym”
Grota Łokietka · Ruhm für Seite 1
Karczma „Rzym” · geteilt / leer
Wieża mariacka · Ruhm für Seite 2
Sitz 1 · Pan Twardowski · Karczma „Rzym”
Sitz 2 · Syrenka Warszawska · Karczma „Rzym”
Sitz 2 · Złota Kaczka · Wieża mariacka
Sitz 1 · Władysław Łokietek · Grota Łokietka
Grota Łokietka · Ruhm für Seite 1
Karczma „Rzym” · geteilt / leer
Wieża mariacka · Ruhm für Seite 2
```

### Seed 13, Warszawa beginnt

Ruhm Kraków–Warszawa **2–2**.

```text
Sitz 2 · Złota Kaczka · Wieża mariacka
Sitz 1 · Pan Twardowski · Karczma „Rzym”
Sitz 2 · Bazyliszek · Karczma „Rzym” · Pan Twardowski (Sitz 1)
Sitz 1 · Szewczyk Skuba · Karczma „Rzym” · Bazyliszek (Sitz 2) → Wieża mariacka
Grota Łokietka · geteilt / leer
Karczma „Rzym” · Ruhm für Seite 1
Wieża mariacka · Ruhm für Seite 2
Sitz 1 · Szewczyk Skuba · Karczma „Rzym”
Sitz 2 · Syrenka Warszawska · Karczma „Rzym”
Sitz 1 · Władysław Łokietek · Grota Łokietka
Sitz 2 · Syrenka Warszawska · Wieża mariacka
Grota Łokietka · Ruhm für Seite 1
Karczma „Rzym” · geteilt / leer
Wieża mariacka · Ruhm für Seite 2
Sitz 2 · Złota Kaczka · Karczma „Rzym”
Sitz 1 · Władysław Łokietek · Karczma „Rzym”
Sitz 1 · Pan Twardowski · Grota Łokietka
Sitz 2 · Złota Kaczka · Grota Łokietka
Grota Łokietka · geteilt / leer
Karczma „Rzym” · geteilt / leer
Wieża mariacka · geteilt / leer
```
