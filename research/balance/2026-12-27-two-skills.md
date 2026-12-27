# Podania v55 — Kliny na Biedę und Rozejm na weselu

**Entscheidung.** Beide Karteneffekte bleiben auf v55 unverändert. Vier getrennte Varianten gingen in ein fest begrenztes Screening. Keine bestand die vorab gesetzte Hürde. Der reservierte Holdout blieb geschlossen.

## Diagnose

Kliny setzt im Bestand eine eigene hörbare, sichtbare Figur mit negativem Nettostimmenwert aus vorübergehenden Modifikatoren voraus. Die optionale Übertragung ist am selben Ort auf einen sichtbaren, hörbaren Gegner ohne Blickschutz begrenzt. Rozejm braucht zwei persönlich verstummte Figuren am selben Ort. Es kann aus einem leeren Gleichstand einen gegnerischen Vorsprung machen. Im Brettfall gingen die Stimmen durch die beiderseitige Wiederherstellung von 0:0 auf 1:2.

Der frühere Versuch lieferte einen Hinweis auf die Aktionskosten. Die Kliny-Variante mit zusätzlichem Schutz vor Versetzen kam im damaligen taktischen Test auf zwei Ausspiele in 505 legalen Entscheidungen. Beim Versuch mit Rozejm erhielt der Gegner als Preis eine Karte. Der breitere Effekt verlor im kombinierten normalen Holdout rund vier Prozentpunkte. Engine und Bots waren andere. Die Zahlen begründen die Hypothese, gingen aber nicht in die heutige Auswertung ein.

## Effekte und Gegenmittel

- **Kliny · Rückzug.** Neben dem alten Abbau darf eine eigene sichtbare, hörbare Figur zu einem offenen Nachbarort reisen und am Ziel bis zu zwei Punkte eigenen Nettoabzug abbauen. Solch eine Reise kann Weles auslösen. Ohne Abzug erzeugt derselbe Zug im Brettfall dieselben Stimmen wie eine normale Reise, kostet aber zusätzlich die Karte. Ein gesperrter Ausgang, ein geschlossenes Ziel oder Hejnalista stoppen den neuen Zweig.
- **Kliny · Stimmtausch.** Neben dem alten Abbau darf eine eigene sichtbare, hörbare Figur eine bereits verdiente Bonusstimme zahlen, um einem sichtbaren, hörbaren Gegner ohne Blickschutz am selben Ort bis zu zwei positive Nettobonusstimmen zu nehmen. Der Brettfall wechselte von 2:3 auf 1:1. Gegen nur eine Bonusstimme brachte der Tausch keine Verbesserung der Stimmendifferenz. Sichtbarkeit, Blickschutz und der eigene Vorrat an Bonusstimmen halten das Fenster klein.
- **Rozejm · Auseinandergehen.** Die ursprüngliche Paarheilung bleibt eine Wahl. Alternativ darf eine eigene sichtbare Figur vor einem sichtbaren hörbaren Gegner zu einem offenen Nachbarort zurückweichen und bei Ankunft ihr persönliches Verstummen verlieren. Die Gegenseite behält die Ausgangsposition. In der geprüften Kette zog Świtezianka zu Piotrowin, erhielt ihre Stimme zurück, gab Piotrowin +2 und weckte Skałka. Ein versteckter Gegner, eine Sperre am Ausgang oder ein geschlossenes Ziel verhindern den Zweig. Bei einer bereits hörbaren Figur kann dieselbe gewöhnliche Reise die Karte sparen.
- **Rozejm · beidseitiger Blickschutz.** Je eine sichtbare Figur beider Seiten am Ort erhält ihre Stimme zurück, falls persönlich verstummt, oder eine einmalige Blickabwehr, falls hörbar und ungeschützt. Das kann dem Gegner den größeren Vorteil geben. Im Test übernahm die wiederhergestellte gegnerische Figur mit drei Stimmen sofort den Ort. Ortsstille bleibt bestehen. Der gewährte Schutz blockierte einen konkreten Basiliskenblick einmal.

## Vergleich gegen Kontrolle und Bewegung

Zwei vorab festgelegte Seeds, gespiegelte Starts und auf beiden Seiten entweder fairer Normal- oder fairer Taktikbot. Jede Reihe enthält 16 Spiele und ihren gepaarten unveränderten Vergleich. Die beiden unveränderten Vergleichsgruppen wurden je einmal gespielt. Ein Fenster ist ein eigener Zug, in dem die Karte mindestens ein legales Ziel hatte. Remis zählt als halber Punkt.

| Variante | Siege–Remis–Niederlagen | Punkte | Unverändert | Legale Fenster | Ausgespielt |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kliny · Rückzug | 2–5–9 | 28,1 % | 28,1 % | 36 | 0 |
| Kliny · Stimmtausch | 2–5–9 | 28,1 % | 28,1 % | 0 | 0 |
| Rozejm · Auseinandergehen | 1–4–11 | 18,8 % | 21,9 % | 26 | 0 |
| Rozejm · beidseitiger Blickschutz | 2–4–10 | 25,0 % | 21,9 % | 26 | 0 |

In den beiden unveränderten Decks gab es in dieser Stichprobe kein legales Fenster. Der jeweils beste legale Kartenzug lag bei sofortiger Ortsführung in keinem neuen Fenster vor dem jeweils besten anderen Zug. Bei Klinys Rückzug war er in 26 von 36 Fenstern gleichauf und in zehn schlechter. Rozejm als Rückzug lag in 20 von 26 Fenstern zurück, der beidseitige Blickschutz in 24 von 26. Als unmittelbare Alternativen lieferten Wiosło und Rękawka häufig entweder einen zusätzlichen Nutzen oder Stimmen ohne Abgabe einer Stellung.

Diese Auswertung bewertet sofortige Ortsführungen, nicht alle künftigen Nutzen eines Schutzes oder Kartenstapels. Die kleinen Änderungen der Partieergebnisse bei Rozejm sind keine Wirkung eines Ausspiels, da die Karte nie eingesetzt wurde. Das größere Angebot an legalen Zügen kann bei Botheuristik und Zufallswahl auch die übrige Zugfolge ändern. Zwei Seed-Blöcke erlauben keine belastbare Genauigkeit für Effektgrößen. Die reale Stärke der erzwungenen Skałka-Kette und die Häufigkeit im menschlichen Spiel bleiben getrennte Fragen.

## Aufwand und Reproduktion

96 neue Partien im Screening, 5,84 CPU-Sekunden und 3,60 Sekunden Laufzeit. Der Warmstart brauchte 96 Cache-Treffer, keine neue Partie und 0,41 CPU-Sekunden. Die priorisierten v52-Befunde waren mit den fairen v55-Regeln und Policies nicht als Cachetreffer verwendbar. Der Schlüssel trennt Engine, Variante, beide geordneten Decks, Policyversionen, Sitz, Seed und Start. 22 gezielte Brettprüfungen mit 18 legalen Zugübergängen liefen unabhängig von den Botspielen in 0,44 CPU-Sekunden.

In der lokalen deutschen Desktop-Vorschau wurden über den normalen Spieleinstieg die beiden unveränderten Kartentexte bestätigt. Die experimentellen Effekte wurden nur in der Sandbox geprüft. Für diesen Durchgang gab es keinen neuen Mobil-, Vier-Sprachen- oder angemeldeten Live-Test. Die Werkstatt blieb auf v55.

[Aggregierte Matchups und Opportunitätskosten](2026-12-27-two-skills.csv) · [Varianten und Prüfdaten](2026-12-27-two-skills.json)
