# Próby losu als optionale Testregel

[Próby losu im Browser ausprobieren](https://aleksander94jasicki-a11y.github.io/Polish-mythologie-and-legends-cardgame/?proby=1). Das Kontrollkästchen im Partiemenü gilt für das Botduell und das Duell zu zweit am selben Gerät. Im normalen Einstieg ist es aus. Beim Rückkampf wird dieselbe Auswahl übernommen.

Einmal pro Seite und Partie kannst du eine Aktion für eine eigene Figur aufwenden, die aktuell Stimmen abgibt. Wähle **Sicher** für +1 Stimme. Beim **Wagnis** erhält dieselbe Figur mit 50 Prozent Chance +2 Stimmen, sonst +0. Die Stimme verfällt wie andere Zusatzstimmen am Rundenende. Eine Probe kostet eine Aktion und keine Handkarte. Sie vergibt weder Ruhm noch einen Extrazug. Beide Ausführungen verwenden dieselbe Figur und verbrauchen den einmaligen Einsatz. Die Ortsregeln gelten auch für die Zusatzstimmen.

Die sichere Wahl hilft, wenn eine Stimme genügt. Bei einem Rückstand um eine Stimme kann das Wagnis einen Ort gewinnen, den die sichere Variante lediglich teilt. Beim Wagnis hängt die Chance von keiner Karte, Sammlung oder gegnerischen Strategie ab.

## Gemessene Botduelle

Acht vorhandene Decks inklusive beider Starter sowie Schutz, Bewegung, Pakt und Mischrezepten. Pro Variante 23.040 Läufe in zwei Seed-Blöcken, mit den Sitzspiegeln aus dem bestehenden [Duellvergleich](duellvergleich.md). Die Bot-Wertung mittelt beim Wagnis beide Ergebnisse, ohne den Ausgang vorab abzurufen. Zahlen der Sitzspiegel sind keine unabhängigen Beobachtungen.

| Variante | Remis | Startseite gewinnt | Sicher gewählt | Wagnis gewählt | Wagnis erfolgreich |
|---|---:|---:|---:|---:|---:|
| Standard | 45,49 % | 26,57 % | – | – | – |
| Nur an Orten mit wirksamen gegnerischen Stimmen | 45,54 % | 26,36 % | 610 | 164 | 72 |
| Jeder Ort mit einer eigenen wirksamen Figur | 45,63 % | 26,25 % | 662 | 206 | 92 |

Die offenere Variante gab beiden Spielweisen etwas mehr Gelegenheiten. Gegenüber dem Standard änderte sich der Sieganteil eines Decks in diesen Paarungen um höchstens fünf Prozentpunkte. Die Bots nutzten die Option selten, wenn das Ausspielen einer Figur mehr brachte. Die 92 erfolgreichen Wagnisse sind beobachtete Bot-Ergebnisse und ändern die hinterlegte Chance von 50 Prozent nicht. Die Testregel gibt eine zusätzliche Entscheidung bei knappen Ortswertungen. Die Remisquote blieb nahe am Standard.

```sh
node browser/playtest.cjs
for variant in basis probe-eng probe; do
  node browser/duellvergleich.cjs "$variant" 80 1
  node browser/duellvergleich.cjs "$variant" 80 50001
done
```

Die Regeltests prüfen Kosten, beide Wagnis-Ausgänge, regulären Ruhm und den einmaligen Verbrauch. Browsertests prüfen Opt-in, Standard und die Runde nach der Probe. Ergebnisse aus menschlichen Partien sowie Tests auf einem physischen iPhone und mit Safari stehen aus.
