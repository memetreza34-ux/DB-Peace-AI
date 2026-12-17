# DB Courage

Inoffizielles Azubi-Projekt. Die alte App im übergeordneten Ordner läuft unabhängig weiter.

## Sofort starten

index.html herunterladen und direkt im Browser öffnen. Auf GitHub wird der Quelltext angezeigt. Alle fünf Illustrationen sind eingebettet. Hilfe-Links öffnen externe Seiten. Keine Datenerhebung durch die Übung, keine Meldungsannahme. Beim Neuladen verschwindet der Fortschritt.

## Präsentieren

Pitch.pdf im Vollbild öffnen. Nach Folie 2 zur App wechseln und die Werkstattszene spielen. Praxis.pdf enthält Projektsteckbrief, Sprechtext, Moderation, Testbogen, Auswertung und Pilotplan. Plakat.pdf ist für A4 gedacht. Die Bilder sind KI-generiert. Für einen offiziellen Einsatz zuerst Inhalte, Gestaltungsrechte und Standortkontakte mit den zuständigen Stellen prüfen.

## Optional mit QR-Code im Raum

Nur in einem zugelassenen, vertrauenswürdigen WLAN verwenden. Python 3 und für den QR-Code qrencode installieren. Auf dem Mac die WLAN-Adresse in den Netzwerkeinstellungen ablesen. Im Ordner courage ausführen und die Beispieladresse ersetzen.

    python3 vorfuehrung.py 192.168.1.23

Der QR-Code im Terminal gilt während der Vorführung. Alle im Netz mit Zugriff auf diese Adresse können die statische App per HTTP abrufen. Der Server liefert nur die App und schreibt kein Zugriffsprotokoll. Mit Strg+C beenden. Wenn Geräte im WLAN voneinander isoliert sind, lokal vom Laptop präsentieren.

## Bearbeiten

Im Stammverzeichnis npm ci ausführen, dann in courage wechseln. node build.cjs erstellt index.html aus src und img mit Tailwind. node material.cjs erzeugt die Druckvorlagen. In Chrome bei 100 Prozent mit Hintergrundgrafiken, ohne Kopf- und Fußzeilen und ohne Rand ausgeben. Pitch im Querformat 1280 × 720 CSS-Pixel, die anderen Seiten in A4. Die PDF-Dateien bei Änderungen ersetzen.

## Live-Pitch und Gruppenmodus

Live-Pitch.html im Browser öffnen. Auf Folie 2 „Jetzt ausprobieren“ wählen. Zweimal abstimmen, bei Bedarf einen anderen Weg vergleichen, unten über „Zum Pitch“ zu Folie 3 wechseln. Die Übung ist in die Datei eingebettet. Nach jeder App-Änderung zuerst node build.cjs und dann node material.cjs ausführen.

Die App bietet im Menü einen Gruppenmodus. Die Abstimmung erfolgt per Handzeichen. Die App erfasst keine Stimmen. Bei sensiblen Themen kann die Moderation stattdessen selbst zwei Antworten auswählen. Die 30 Ausgänge sind mögliche Verläufe und keine Prognosen.
