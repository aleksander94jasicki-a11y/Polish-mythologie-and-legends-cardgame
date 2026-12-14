# Bildsprache von Podania

Pan Twardowski ist die freigegebene Referenz. Gouache mit sichtbarem Pinselduktus, klare Silhouetten und sparsam eingesetzte polnische Volksmotive tragen die Bilder. Die Figuren wirken wie Gestalten eines erwachsenen Märchens. Kulleraugen und Renaissance-Porträtrealismus gehören außerhalb dieser Bildsprache.

Für weitere Motive bleiben Gesicht, Hände und erzählender Gegenstand innerhalb des inneren Bildfelds. Oben und unten Zuschnittreserve einplanen. Titel, Sammlung, Kartentyp, Regeln und Lore setzt die Oberfläche als lesbaren Text. Die vorhandene Probe enthält Beschriftungen; im Spiel erscheint ein Ausschnitt, in der Karteninfo ist das ganze Bild zugänglich.

Sammlung links und Typ rechts erhalten ein Zeichen und den ausgeschriebenen Namen. Der gleiche neutrale Rücken schützt alle verdeckten Handkarten. Im Kartenbuch stehen Figuren, Gegenstände, Fertigkeiten und gemeinsame Schauplätze. Der Browserdruck zeigt sie mit eigenem Textfeld. Für die Offlineansicht mit Illustration den Projektordner herunterladen und index.html öffnen.

## Warschauer Ortsbilder

- **Piwnica Bazyliszka**
- **Lochy pałacu Ostrogskich**
- **Brzeg Wisły**

Die drei PNG-Originale liegen unter [assets/originale](../assets/originale/). Die WebP-Dateien sind mit denselben stabilen Orts-IDs verknüpft.

## Nach einem Spieltest einen Text ändern

In [karten.js](karten.js) die stabile ID suchen, etwa `pan-twardowski`. Die Felder `effect`, `lore`, `collection`, `type`, `name` und `art` sind voneinander unabhängig. `art` verweist auf eine separate Bilddatei oder ist leer. Hand, Kartenbuch, Aktionshinweis und Druckbogen beziehen ihre Texte aus dieser Datei. Für reine Textkorrekturen genügt der Eintrag in `effect`. Wenn sich die tatsächliche Regel ändert, muss auch ihre Ausführung im Regelkern geprüft werden.

## Designregister · Browserfassung 0.6 · 14. Dezember 2026

Das Kartenbuch umfasst 37 Motive. **22 Motive sind illustriert und gesetzt.** Die übrigen 15 nutzen die typografische Vorlage. Die Tabelle zählt jede Karte einmal, unabhängig von der Anzahl Exemplare im Deck.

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
| Piwnica Bazyliszka | Warszawa i Urzecze | Ort | Browser |
| Lochy pałacu Ostrogskich | Warszawa i Urzecze | Ort | Browser |
| Brzeg Wisły | Warszawa i Urzecze | Ort | Browser |
| Smok Wawelski | Kraków i okolice | Figur | Browser |
| Uczeń Twardowskiego | Kraków i okolice | Figur | Browser |
| Klucz Bramy Floriańskiej | Kraków i okolice | Gegenstand | Browser |
| Wiosło flisaka | Warszawa i Urzecze | Gegenstand | Browser |
| Kamień z Krzywego Koła | Warszawa i Urzecze | Gegenstand | Browser |
| Lajkonik | Kraków i okolice | Figur | Browser |
| Jadwiga | Kraków i okolice | Figur | Browser |
| Czart z karczmy | Kraków i okolice | Figur | Browser |
| Wars | Warszawa i Urzecze | Figur | Browser |
| Sawa | Warszawa i Urzecze | Figur | Browser |

Die archivierten [Druckoriginale](../assets/originale/) sind PNGs in 1024 × 1536 Pixeln. Für Smok Wawelski und Uczeń Twardowskiego enthält dieses Repository die WebP-Fassungen; ihre PNG-Originale liegen in der Projektablage. Die drei Gegenstände sowie Czart z karczmy, Jadwiga, Lajkonik, Wars und Sawa sind als WebP eingebunden. Ihre PNG-Originale liegen in der Projektablage. Das Spiel lädt die separaten WebP-Fassungen. Die Druckansicht verwendet ebenfalls die Webbilder als Layoutvorschau.
