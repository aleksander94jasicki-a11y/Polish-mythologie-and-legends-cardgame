# Privates Podania-1v1

Dieses Modul hostet ein Duell mit den beiden vorhandenen Starterdecks. Die Oberfläche des öffentlichen Duells liegt auf GitHub Pages. Ein separater Sites-Worker führt die Partie. Dieselbe Oberfläche lässt sich mit dem Node-Server lokal starten.

## Selbst hosten

Node.js aus dem Projektordner starten:

```sh
node online/server.cjs
```

Lokal öffnet sich der Spielbereich unter `http://127.0.0.1:8787/online/`. Für zwei Geräte muss derselbe Server von beiden erreichbar sein. `PODANIA_HOST` und `PODANIA_PORT` bestimmen die Bindung. Für Verbindungen außerhalb der Entwicklungsumgebung einen vorhandenen HTTPS-Reverse-Proxy verwenden.

Spieler 1 erstellt einen Raum und kopiert den Einladungslink. Spieler 2 öffnet den Link und wählt sein Deck. Es gibt keine Raumliste und keine Spielerregistrierung. Der Einladungslink kann einmal angenommen werden. Jede Rolle hat einen separaten Sitzungsschlüssel. Nach dem Neuladen kann derselbe Browsertab wieder einsteigen. Deutsch ist voreingestellt. Beide Browser können unabhängig auf Englisch wechseln.

Der Transporttest führt eine Partie über die HTTP-Schnittstelle aus:

```sh
node --test online/transport.test.cjs
```

## Zustände und Betrieb

Der Server verwendet denselben Regelkern wie das Browser-Spiel. Er akzeptiert nur einen der legalen Züge für dessen aktuellen Spieler und die aktuelle Sequenz. Die Antworten enthalten die eigene Hand, öffentliche Figuren und Stimmen sowie die Anzahl der gegnerischen Karten. Der gegnerische Handinhalt und beide Nachziehstapel bleiben auf dem Server. Der Browsertab speichert seinen eigenen Sitzungsschlüssel. Die Spracheinstellung bleibt separat im Browserprofil. Die Aufrufe dienen dem aktuellen Duell.

Räume laufen sechs Stunden nach der Erstellung ab. Der Server hält sie im Speicher. Browser-Reloads sind abgedeckt; beim Neustart des Servers enden die Räume. Der lokale Dienst benötigt keine externen APIs, Konten oder Pakete.

## Öffentlicher Betrieb

Die [Online-Lobby](https://aleksander94jasicki-a11y.github.io/Polish-mythologie-and-legends-cardgame/online/) verwendet einen Worker in ChatGPT Sites mit privater D1-Bindung. Gäste gelangen über den einmaligen Einladungslink in den Raum. Der Worker vergleicht Einladungs- und Sitzungsschlüssel mit ihren Hashes. Die Datenbank aktualisiert einen Raum nur mit der erwarteten Zugsequenz. Es gibt keine Raumliste. Der API-Endpunkt ist über HTTPS erreichbar. Der Browser braucht für die Partie weder Zugangsdaten zu Sites noch ein Spielerkonto.

Die Einladungs- und Sitzungsschlüssel sind Zugangsdaten. Die Sprache ist eine Geräteeinstellung und wird an den Worker nicht übertragen. Räume sind sechs Stunden erreichbar. Abgelaufene Räume werden bei der nächsten Raumerstellung gelöscht. Ein Browser-Reload im selben Tab erhält die Sitzung.

Der Worker lässt sich mit `node online/relay/build.cjs > worker.mjs` aus dem Spielkern und `online/relay/service.mjs` zusammensetzen. Im selben Ordner liegen die Migrationen der privaten D1-Bindung `DB`.
