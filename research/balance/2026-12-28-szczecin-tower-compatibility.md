# Szczecin und Marienturm · Regeltext und Spielstandkompatibilität

**Status.** Die private Werkstatt bleibt bei v63. Vorbereitet wurden zwei getrennte lokale Stände. Der erste ändert nur Ortstexte. Der zweite enthält zusätzlich die Besitzerkorrektur für neu gestartete Partien. Die Besitzerkorrektur wartet vor Veröffentlichung auf ausdrückliche Bestätigung.

## Szczecin, bestehende Regel

Der Nachschub wird bei der Ortswertung vor der jeweiligen Schlussrunde geprüft. Bei einem eindeutigen Sieger zieht auf jeder unterlegenen Seite der Spieler der ersten hörbaren Figur an der Quelle eine Karte, soweit Vorrat vorhanden ist. Bei Gleichstand oder ohne hörbare Figur auf der unterlegenen Seite gibt es keinen Nachschub. Die Schlussrunde zahlt keinen Nachschub aus.

Die Ort-Info zeigt in Deutsch, Englisch, Polnisch und Persisch das jeweilige Rundenfenster: Kurzpartie 1–2; Langpartie zu zweit 1–9, zu dritt 1–6 und zu viert 1–4. Die Katalogvorschau nennt die passenden Grenzen. Die Auswahl, Abrechnung und Wertung ändern sich nicht.

Deterministische Prüfung der beiden Zweierformate und beider Regelversionen mit gleicher Brettstellung. Świtezianka reist stumm vom Nachbarort zur Quelle. Eine weitere eigene Figur bleibt dort hörbar und verliert 1:2. Bei der Wertung erhält die unterlegene Seite in der vorletzten Runde genau eine Ortskarte, im Finale keine. Die Vier- und Dreiergrenzen wurden aus der unveränderten Rundenfunktion überprüft.

## Marienturm und vorübergehende Kontrolle

Regulär nachstellbar: Platz 1 spielt Sawa am Turm und erzählt die Sage. Platz 2 spielt Opętany, wählt Sawa mit einer Stimme vor Ortsregel und übernimmt vorübergehend die Kontrolle. Opętany ist die neueste Figur und bleibt am Turm. Die bisherige Routine gibt Sawa an die Hand von Platz 2. Der Turmtext nennt hingegen den Besitzer, und Opętany beschreibt ausdrücklich eine vorübergehende Übernahme. Die allgemeine Rückgabe im Spiel geht an den ursprünglichen Besitzer.

Der reine Textstand legt die tatsächliche v63-Ausnahme offen und dokumentiert die Ein-Stimmen-Obergrenze je Seite auf der Sagenseite. Der Regelkandidat verwendet für **neue** Partien die allgemeine Rückgabe an den ursprünglichen Besitzer. Nach denselben Zügen hat Platz 1 Sawa auf der Hand. Opętany bleibt am Turm und die Ortsstimmen sind weiterhin 0:1. Gewöhnliche Rückgaben ohne vorherige Übernahme behalten denselben Empfänger. Ein Fall mit zwei Stimmen vor Ortsregel bestätigt die weiterhin unveränderte Obergrenze von einer Stimme.

## Schutz alter Spielstände und Testnachweis

- Die bisherige Regel und ihre Engine-Kennung werden beim Laden als v4 beibehalten. Ein Speichern nach Fortsetzung behält die alte Regelkennung und, wenn vorhanden, die ursprüngliche gespeicherte Build-Angabe. Regel 5 hat eine eigene Kennung für neue Partien. Falsch kombinierte Regelversion und Engine-Kennung werden abgelehnt. Alte Spielberichte werden weder umgeschrieben noch erneut aufgezeichnet.
- Sechs Speicherfälle mit v61-, v62- und v63-Metadaten über Kurz- und Langpartie wurden gegen die veröffentlichte v63 bis zum Ende weitergespielt. Zustände, legale Züge, Wertung, Hand und nächster Zufallswert stimmten überein. Zusätzlich wurde pro Format ein echtes v63-Botspiel direkt nach der Übernahme und alten Turmrückgabe gespeichert. Beide Partien liefen nach Wiederherstellung bis zum Endergebnis identisch. Zwei frische v5-Speicherfälle ließen sich ebenfalls wiederherstellen.
- Browser bei 390 CSS-Pixeln: Bei der neuen Rückgaberegel erschien Sawa nach der Handübergabe bei ihrem Besitzer. Mit der alten Regel erschien sie danach in der Hand des Übernehmenden. Das Rückgabesignal aus v63 blieb in beiden Fällen erhalten. Je ein bereits betroffenes v63-Botspiel wurde pro Modus geöffnet, weitergespielt, gespeichert und erneut geladen. Bei Wiederholung der gespeicherten Züge liefen keine Animationen nach.
- Die Quellenangaben wurden in beiden Zweierformaten, die Turmobergrenze in der Langpartie in allen vier Sprachfassungen geprüft, einschließlich persischer Ziffern und RTL. Keine horizontale Seitenüberbreite in der mobilen Vorschau. Kein Test auf einem physischen Gerät, keine authentifizierte Produktionsabfrage und keine Freigabe des privaten Prüfstands.
