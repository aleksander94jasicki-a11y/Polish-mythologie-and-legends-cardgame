# Privates Podania-1v1

Dieses Modul hostet ein Duell mit den beiden vorhandenen Starterdecks. Die GitHub-Pages-Adresse ist weiterhin der Einstieg für das bisherige Browser-Spiel.

## Selbst hosten

Node.js aus dem Projektordner starten:

```sh
node online/server.cjs
```

Lokal öffnet sich der Spielbereich unter `http://127.0.0.1:8787/online/`. Für zwei Geräte muss derselbe Server von beiden erreichbar sein. `PODANIA_HOST` und `PODANIA_PORT` bestimmen die Bindung. Für Verbindungen außerhalb der Entwicklungsumgebung einen vorhandenen HTTPS-Reverse-Proxy verwenden.

Spieler 1 erstellt einen Raum und kopiert den Einladungslink. Spieler 2 öffnet den Link und wählt sein Deck. Es gibt keine Raumliste und keine Spielerregistrierung. Der Einladungslink kann einmal angenommen werden. Jede Rolle hat einen separaten Sitzungsschlüssel. Nach dem Neuladen kann derselbe Browser wieder einsteigen. Deutsch ist voreingestellt. Beide Browser können unabhängig auf Englisch wechseln.

Der Transporttest führt eine Partie über die HTTP-Schnittstelle aus:

```sh
node --test online/transport.test.cjs
```

## Zustände und Betrieb

Der Server verwendet denselben Regelkern wie das Browser-Spiel. Er akzeptiert nur einen der legalen Züge für dessen aktuellen Spieler und die aktuelle Sequenz. Die Antworten enthalten die eigene Hand, öffentliche Figuren und Stimmen sowie die Anzahl der gegnerischen Karten. Der gegnerische Handinhalt und beide Nachziehstapel bleiben auf dem Server. Das Browserprofil speichert nur seine eigene Sitzung und Sprache. Die Aufrufe dienen dem aktuellen Duell.

Räume laufen sechs Stunden nach der Erstellung ab. Der Server hält sie im Speicher. Browser-Reloads sind abgedeckt; beim Neustart des Servers enden die Räume. Der lokale Dienst benötigt keine externen APIs, Konten oder Pakete.

## Öffentlicher Betrieb

GitHub Pages liefert statische Dateien aus. Für ein Duell über das Internet benötigt die Seite einen freigegebenen HTTPS-Dienst mit Gastzugriff. ChatGPT Sites dokumentiert anonyme Anfragen im öffentlichen Modus und verlangt bei privaten Sites eine Anmeldung. Der Podania-Arbeitsstand enthält keinen bestätigten anonym erreichbaren Worker. Ein späterer Worker braucht serverseitige Prüfung der Raum- und Sitzungsschlüssel sowie eine atomare Aktualisierung der Spielsequenz. Die GitHub-Pages-Oberfläche zeigt erst dann einen öffentlichen Online-Einstieg.
