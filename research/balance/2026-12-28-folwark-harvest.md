# Podania · Erntewahl am Folwark Andrzeja

## Befund

Der Folwark eignet sich als lokaler Test für die Wahl zwischen Liquidität in der laufenden Runde und einer größeren späteren Auszahlung, an der die Gegenseite beteiligt ist. Beide Wege wurden benutzt und funktionierten im Browser. Die Auswahl hing stark von der Botpolitik ab. Die Vergleichspartien zeigen mehr Remis, weniger Siege aus Halbzeitrückstand und mehr Partien mit leerem Stapel. Keiner dieser Befunde begründet einen Regelwechsel. Die private Werkstatt bleibt auf v59.

## Vorprüfung und Spielregel

Vor der Implementierung wurden 32 Standardpartien auf getrennten Seeds beobachtet. Es gab 208 direkte Ausspiele, nach denen eine offene hörbare eigene Figur am Folwark stand. Davon ließen 139 bis zur Folgewertung einen Gegenzug zu und hatten einen eigenen Stapel für einen möglichen Vorschuss. Bei 133 dieser Züge stand auch noch eine weitere eigene Aktion an, bei 135 reichte der sichtbare Vorrat in der Messung für beide theoretischen Auszahlungen. Nur 25 der 139 Fälle hatten bereits sichtbare hörbare Konkurrenz vor Ort. Eine Bedingung mit zwingend anwesender Konkurrenz hätte die meisten Angebote ausgeschlossen. An gewöhnlichen Reisen zählte die Vorprüfung 85 Abreisen und drei Rückkehrer. Daher löst ein reguläres Figurenausspiel die Wahl aus. Die in der Serie gezeigte Verteilung oder Einbehaltung der Ernte ist der thematische Bezug für eine erfundene Spielregel.

- **Jetzt einbehalten.** Der Platz zieht eine Karte sofort vor und in der Folgerunde eine Karte weniger als Grundnachzug. Das Angebot setzt eine weitere eigene reguläre Aktion voraus, damit der zeitliche Vorteil tatsächlich nutzbar sein kann.
- **Später teilen.** Steht die Figur bei der Wertung noch offen und hörbar am Folwark und reichen beide Stapel für die Nachzüge, erhält der handelnde Platz in der Folgerunde zwei zusätzliche Karten und der Gegner eine. Verstummen, Entfernen oder Unterdrückung können die Zusage zunichtemachen. Eine vorübergehend verstummte Figur kann bis zur Wertung wieder hörbar werden. Bei zwei gleichzeitig zugesagten Teilungen wird der Vorrat gemeinsam geprüft, damit keine Seite aufgrund der Abrechnungsreihenfolge leer ausgeht.
- **Auslassen.** Keine Karte, kein weiterer Zug, keine verbrauchte einmalige Wahl. Je Platz und Runde öffnet sich höchstens ein Angebot. Einbehalten oder Teilen ist einmal je Platz und Partie möglich. Es muss noch einen regulären Gegenzug geben. Im Finale öffnet sich keine Erntewahl.

Nur der bisherige Ortsbonus für Rückkehrer weicht in dieser Sandbox der Erntewahl. Sawa ist lediglich eine Übungsfigur. Weder ihre Identität noch ein bereits erwachtes Wirtshaus sind Voraussetzungen. Gewertet werden weiterhin die bestehenden Ortspunkte und Ruhmregeln. Die v59-Karten und die vorhandenen zwei Folwark-Bilder bleiben erhalten.

## Gepaarter Langpartietest

320 vollständige Langpartien mit 20 frischen Seedblöcken. Zwei feste Paarungen, gespiegelte Starts, faire Normal- und Taktikpolitik sowie unveränderter und experimenteller Folwark ergaben je 160 Partien. Karczma Rzym und Adamczycha hatten in beiden Armen identische v59-Regeln. Vier Startkarten, zwei Basisnachzüge, drei Aktionen, höchstens zwei direkt gelegte Figuren und zehn Runden waren fest. Die Wahlpolitik verwendet Handgröße des eigenen Platzes und sichtbaren Schutz oder sichtbare Konkurrenz, ohne unbekannte Kartenidentitäten oder Ziehreihenfolge. Der Taktikbot bewertet unmittelbare Kartenflexibilität früher und teilt bei umkämpfter, ungeschützter Position seltener. Laufzeit 31,1 Sekunden, CPU-Zeit 33,6 Sekunden. Keine neue Messung mit nachträglich verändertem Bot oder geänderter Regel.

| Runden | Angebote | Vorschüsse | Teilungen | Teilungen ausgezahlt | Teilungen verhindert | Ausgelassen |
|---|---:|---:|---:|---:|---:|---:|
| 1–3 | 255 | 181 | 73 | 43 | 30 | 1 |
| 4–7 | 39 | 14 | 23 | 17 | 6 | 2 |
| 8–10 | 8 | 1 | 4 | 2 | 2 | 3 |
| Gesamt | 302 | 196 | 100 | 62 | 38 | 6 |

292 Fenster boten beide Optionen. Darin wählten die Bots 196 Vorschüsse, 95 Teilungen und einmal Auslassen. Alle 196 Vorschüsse führten zu einem tatsächlich um eins kleineren regulären Nachzug. Die 62 Teilungen gaben den handelnden Seiten 124 und den jeweiligen Gegnern 62 zusätzliche Karten. Keine Teilung scheiterte in der Stichprobe am Vorrat. Der Fall wurde im Regeltest erzwungen. Bei den 62 Auszahlungen führten 27 handelnde Plätze zum Zeitpunkt der Wertung, 19 lagen gleichauf und 16 zurück. Es wurden 92 der 100 Teilungen ohne bereits sichtbaren hörbaren Gegner am Hof angekündigt. Normalbots wählten 89 Teilungen und 52 Vorschüsse, Taktikbots elf Teilungen und 144 Vorschüsse. Das ist starke Abhängigkeit von der Auswahlregel und keine Prognose menschlicher Vorlieben.

| Deck 1 gegen Deck 2 | Bot | Standard S/R/N | Pilot S/R/N |
|---|---|---:|---:|
| Reise gegen Pakt | Normal | 18/6/16 | 18/11/11 |
| Schutz gegen Störung | Normal | 3/3/34 | 1/1/38 |
| Reise gegen Pakt | Taktik | 15/8/17 | 18/11/11 |
| Schutz gegen Störung | Taktik | 2/0/38 | 2/2/36 |

Remis 17/160 → 25/160 (+5,0 Prozentpunkte, gepaartes 95%-Band −1,9 bis +12,5). Siege aus Halbzeitrückstand 28/135 → 20/138 (−6,2 Punkte, Band −14,7 bis +2,6). Führung bis zum Sieg 93/135 → 98/138. Siege aus Rückstand vor dem Finale 7/142 → 5/146. Matchpunkte des Startplatzes 82,5 → 75,5 bei halb gezählten Remis. Ein leerer Stapel trat während regulärer Aktionen in 17/160 bzw. 30/160 Partien auf. Die Zahl regulärer Aktionen mit leerem Stapel stieg von 45 auf 99, während solche mit leerer Hand von vier auf null fielen. Das sind gegenläufige Anzeichen beim Ressourcenverbrauch. Die gemessenen Unterschiede vergleichen zwei komplette Ortsregeln mit veränderten Spielzügen. Sie trennen die zusätzlichen Karten und den entfernten Rückkehrbonus nicht kausal. Der Plan verlangte mindestens 30 Angebote, 15 Entscheidungen je Hauptweg und 20–85 Prozent Auszahlungen unter den Teilungen. Diese Nutzbarkeitsschwellen wurden insgesamt erreicht. Die Balancebefunde bleiben unsicher.

## Verifikation

Zwölf deterministische Enginefälle prüften erreichbares Angebot, Vorschuss und tatsächliche Abbuchung, spätere Zahlung an beide, Basilisken-Gegenzug, Wiederherstellung, doppelte Teilung bei vollem und knappem Vorrat, Zeitfenster, Altregel, Zustand nach Neuladen und faire Beobachtungsgrenzen.

Im Browser wurde die Ernte über das normale Werkstatt-Entree und das tatsächliche Spielszenario nach dem Ausspielen von Sawa geöffnet. Auf Desktop wurde der Vorschuss im Hand- und Stapelstand bis in Runde zwei nachvollzogen. Danach wurde das gespeicherte Angebot geladen und der Basilisken-Gegenzug verhinderte die gewählte Teilung. Im 390-px-Rahmen wurden das geladene Angebot und alle vier Sprachen einschließlich Persisch mit RTL ohne horizontalen Seitenüberstand geprüft. Eine erfolgreiche Teilung zahlte an beide Plätze aus. Die Kurzpartie startete weiterhin mit drei Runden und ausgeschaltetem persönlichem Bericht. Die Dateien für Kurzmodus, v59-Spielbericht und Bilder waren bytegleich und der v59-Berichtsregressionstest bestand. Es gab keinen Test auf einem physischen Handy und keine menschliche Vergleichsserie.
