# Testprotokoll · 0.2

Die folgenden Züge wurden am Regeltext einzeln aufgelöst. Die Wertungen wurden zusätzlich als zwölf ausführbare JavaScript-Fälle geprüft. Der Prüfer berechnet Stimmen aus vorgegebenen Positionen. Er simuliert weder Ziehen noch Zielwahl. Lokal mit Node: `node prototyp/wertung.cjs` im Repo-Stamm. Getestet wurde derselbe Dateiinhalt in einer JavaScript-Laufzeit. Es gab keine menschlichen Testspieler.

## Vollständiges 1v1 · Einstieg über das README

Verwendet beide Zehnerlisten. Für die Wiederholung unten steht jeweils die oberste Karte zuerst. Erste vier auf die Hand. A beginnt.

- A: Twardowski, Łokietek, Pajęczyna, Hejnalista, Cyrograf, Skuba, Zwierciadło, Twardowski, Tajne przejście, Łokietek.
- B: Bazyliszek, Skuba, Zwierciadło, Świtezianka, Hejnalista, Pajęczyna, Bazyliszek, Cyrograf, Tajne przejście, Świtezianka.

| Runde | Vier Aktionen in Zugreihenfolge | Wertung und Gesamtstand A/B |
|---|---|---|
| 1 | A spielt Twardowski ins Wirtshaus, schließt den Vertrag, zieht Cyrograf und wirft ihn ab. Das Wirtshaus kippt. B spielt den Basilisken dorthin und lässt Twardowski verstummen. A spielt Łokietek allein in die Höhle. B spielt Świtezianka an den Turm und ruft den eigenen Basilisken aus dem Wirtshaus zu sich. | Höhle A, Turm B. Der stumme Gast bleibt allein im Wirtshaus. **1/1**. |
| 2 | Alle Figuren abräumen, Ortsseiten behalten, je zwei ziehen. B spielt Hejnalista an den Turm und bricht den Ruf ab. Der Turm kippt. A spielt Skuba dorthin. B legt Pajęczyna an Hejnalista. A legt Zwierciadło an Skuba. | Am Turm eine hörbare Stimme je Seite. **1/1**. |
| 3 | Abräumen und je zwei ziehen. A spielt Twardowski ins Wirtshaus und verzichtet auf den Vertrag. B spielt Bazyliszek dorthin, Twardowski verstummt. A bewegt den stummen Twardowski mit Tajne przejście in die Höhle und zieht den letzten Łokietek. B spielt Cyrograf auf den Basilisken, zieht die letzten zwei Karten und wirft den Geheimgang ab. | Stille reist mit der Figur. Nur B gewinnt das Wirtshaus. **1/2, B gewinnt.** |

## Erkannte Schwäche und erneuter Test

In der ersten Wirtshausfassung erhielt jede Seite mit genau einer Figur eine Bonusstimme. Im ersten Durchlauf gewann der verstummte Twardowski nach dem Weggang des Basilisken dadurch allein den Ort. Das hob gerade den Effekt auf, den der Blick an diesem Ort haben soll. Änderung: Der Einzelgast erhält den Bonus nur, wenn er selbst eine Stimme hat. Dieselbe Stellung vor und nach der Änderung ergab A bzw. keinen Sieger. Mit der alten Wertung wäre die Partie 2/2 ausgegangen.

## Weitere durchgespielte Runden aus festen Händen

- **2v2, Alltag überall.** A1 spielt Łokietek in die Höhle, B1 Skuba ebenfalls. A2 spielt Świtezianka dazu und verzichtet auf das Herbeirufen. A1 und B1 spielen Starter A, A2 und B2 Starter B. B2 spielt Hejnalista an den Turm und bricht ab. Zweiter Umlauf: A1 legt Pajęczyna an den eigenen Łokietek, die Höhle kippt. B1 zieht Skuba regulär an den Turm. A2 spielt Hejnalista dorthin, B2 passt. Höhle 3/0 für Team A, Turm trotz zweier B-Figuren 1/1. Ein Ruhm für A. Team-Aggregation zusätzlich mit gegnerischer Figur in der Höhle geprüft.
- **Dreier, Alltag überall.** A spielt Łokietek, B Twardowski ohne Vertrag, C Skuba, alle in die Höhle. Nach diesem Umlauf 1/1/1. A legt Pajęczyna an Łokietek, B und C passen. Die Sagenseite wertet 2/1/1, genau ein Ruhm für A. Separat geprüft: Bei 2/2/1 erhält auch der Drittplatzierte keinen Punkt.
- **Spiegel und unterbrochener Ruf, 1v1.** A spielt Hejnalista an den Turm und bricht ab. B spielt Skuba in die Höhle. A rüstet Hejnalista mit dem Spiegel aus. B spielt den Basilisken an den Turm und blickt den Trompeter an. Der Basilisk verstummt selbst. Turm A, Höhle B. Gegenprobe vor Bs letztem Zug: Tajne przejście auf den Trompeter wäre für A wegen des Rufes auch mit Spiegel gesperrt. Ein zweiter Blick wird durch die Reflexion nicht ausgelöst.

Die festen Hände prüfen Konflikte gezielt. Zufallsverteilungen, Spieltempo, optimale Strategien und Sitzvorteile sind offen.
