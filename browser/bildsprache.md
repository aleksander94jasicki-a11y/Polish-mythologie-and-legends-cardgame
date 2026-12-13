# Bildsprache von Podania

Pan Twardowski ist die freigegebene Referenz. Gouache mit sichtbarem Pinselduktus, klare Silhouetten und sparsam eingesetzte polnische Volksmotive tragen die Bilder. Die Figuren wirken wie Gestalten eines erwachsenen Märchens. Kulleraugen und Renaissance-Porträtrealismus gehören außerhalb dieser Bildsprache.

Für weitere Motive bleiben Gesicht, Hände und erzählender Gegenstand innerhalb des inneren Bildfelds. Oben und unten Zuschnittreserve einplanen. Titel, Sammlung, Kartentyp, Regeln und Lore setzt die Oberfläche als lesbaren Text. Die vorhandene Probe enthält Beschriftungen; im Spiel erscheint ein Ausschnitt, in der Karteninfo ist das ganze Bild zugänglich.

Sammlung links und Typ rechts erhalten ein Zeichen und den ausgeschriebenen Namen. Der gleiche neutrale Rücken schützt alle verdeckten Handkarten. Im Kartenbuch stehen elf Figuren, Gegenstände und Fertigkeiten sowie drei gemeinsame Schauplätze. Der Browserdruck zeigt sie mit eigenem Textfeld. Für die Offlineansicht mit Illustration den Projektordner herunterladen und index.html öffnen.

## Warschauer Ortsbilder

- **Piwnica Bazyliszka**
- **Lochy pałacu Ostrogskich**
- **Brzeg Wisły**

Die drei PNG-Originale liegen unter [assets/originale](../assets/originale/). Die WebP-Dateien sind mit denselben stabilen Orts-IDs verknüpft.

## Nach einem Spieltest einen Text ändern

In [karten.js](karten.js) die stabile ID suchen, etwa `pan-twardowski`. Die Felder `effect`, `lore`, `collection`, `type`, `name` und `art` sind voneinander unabhängig. `art` verweist auf eine separate Bilddatei oder ist leer. Hand, Kartenbuch, Aktionshinweis und Druckbogen beziehen ihre Texte aus dieser Datei. Für reine Textkorrekturen genügt der Eintrag in `effect`. Wenn sich die tatsächliche Regel ändert, muss auch ihre Ausführung im Regelkern geprüft werden.

## Designregister · Grundspiel v0.3 · 13. Dezember 2026

Grundspiel v0.4 ergänzt drei Warschauer Orte mit der typografischen Vorlage. Grundspiel v0.5 ergänzt zwölf typografisch gesetzte Karten. Das Kartenbuch umfasst mit v0.6 jetzt 37 Motive. Die [Illustrationspriorität der acht neuen Motive](spielstand-v0.6.md#illustrationspriorität) steht im aktuellen Spielstand. Zwölf sind illustriert. Die drei Warschauer Ortsbilder erscheinen im Kartenbuch und beim gezogenen Ort auf dem Brett.

**9 fertige Illustrationen, 9 vollständig illustrierte und gesetzte Karten.** Im Kartenbuch sind insgesamt 14 Motive gesetzt. 5 davon verwenden die typografische Vorlage. Im Browserduell sind 9 der 13 verwendeten Motive illustriert. Świtezianka steht im Kartenbuch und Druckbogen.

| Fertig illustriert und gesetzt | Sammlung | Kartentyp | Einsatz |
|---|---|---|---|
| Pan Twardowski | Kraków i okolice | Figur | Browser und Tisch |
| Bazyliszek | Warszawa i Urzecze | Figur | Browser und Tisch |
| Zwierciadło | Warszawa i Urzecze | Gegenstand | Browser und Tisch |
| Szewczyk Skuba | Kraków i okolice | Figur | Browser und Tisch |
| Władysław Łokietek | Kraków i okolice | Figur | Browser und Tisch |
| Pajęczyna | Kraków i okolice | Gegenstand | Browser und Tisch |
| Grota Łokietka | Kraków i okolice | Ort | Browser und Tisch |
| Syrenka Warszawska | Warszawa i Urzecze | Figur | Browser |
| Złota Kaczka | Warszawa i Urzecze | Figur | Browser |

**Typografisch gesetzt, Illustration offen:** Hejnalista, Świtezianka, Cyrograf, Karczma „Rzym” und Wieża mariacka. Diese Zählung umfasst das aktuelle Kartenbuch. Ideenfundus und Spielbalance haben eigene Arbeitsstände.

Die archivierten [Druckoriginale](../assets/originale/) sind PNGs in 1024 × 1536 Pixeln. Das Spiel lädt die separaten WebP-Fassungen. Die Druckansicht verwendet ebenfalls die Webbilder als Layoutvorschau.
