# Testplan — WissensTresor

## 1. Automatisierte Vorabprüfung
- `new Function(code)` Syntax-Validierung des eingebetteten `<script>`-Blocks (0 Fehler).
- Prüfung auf 0 externe CDN-/Netzwerk-Links in `<script>` oder `<link>`.

## 2. Manuelle Funktions- & Akzeptanztests
| ID | Szenario | Erwartetes Ergebnis |
|---|---|---|
| F-01 | Startansicht öffnen | Beispiel-Vault mit 5 Artikeln geladen; Markdown wird live rechts gerendert. |
| F-02 | Auf `[[Wikilink]]` in Vorschau klicken | Zielnotiz öffnet sich; existiert sie noch nicht, wird sie neu angelegt. |
| F-03 | Checkliste in Vorschau anklicken | Checkbox schaltet zwischen `[ ]` und `[x]` im Markdown um und speichert. |
| F-04 | Knowledge Graph öffnen | Knoten & Kanten bewegen sich flüssig; Zoom, Pan, Knoten-Drag, Suche und Klick-Öffnen funktionieren. |
| F-05 | `Cmd/Ctrl+K` drücken | Befehlspalette öffnet sich; Tippen filtert Notizen und Befehle. |
| F-06 | `.md`-Export & Vault-JSON-Import | Dateien werden korrekt exportiert und verlustfrei wieder eingelesen. |
| F-07 | Multi-Tab-Sync | Änderung in Tab A aktualisiert die Notiz live in Tab B. |

## Verweise bei Umbenennung erhalten

Ordner/Titel und id:… lösen gleichnamige Ziele auf. Beim Umbenennen werden eindeutige Verweise aktualisiert. Gleichzeitige Bearbeitungen mit gemeinsamem Ausgangsstand können Konfliktkopien erzeugen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in WissensTresor sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Löschungen von Notizen und Konfliktkopien erhalten

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Löschmarken verhindern das Wiederauftauchen beim Abgleich mit einem älteren Stand. Bei parallelem Bearbeiten und Löschen bleibt eine lokale Konfliktkopie abrufbar. Die Prüfung umfasst Tabs, WebRTC und Wiederverbindung.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Unbegründete Konfliktkopien bei Umbenennung vermeiden

Notizen lassen sich über die Suche, den Canvas-Graph oder die Tastenkombination Strg bzw. Cmd und K öffnen. Der Markdown-Export sichert eine einzelne Notiz. Das JSON enthält den gesamten lokalen Bestand. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Rollen und Verbindungszustände im WebRTC-Dialog erklären

Notizen lassen sich über die Suche, den Canvas-Graph oder die Tastenkombination Strg bzw. Cmd und K öffnen. Der Markdown-Export sichert eine einzelne Notiz. Das JSON enthält den gesamten lokalen Bestand. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Markdown-Download im Editor beschriften

Die Schaltfläche für den Markdown-Export nennt Format und Aktion. Der Test löst den Download per Eingabetaste aus.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Notizeingaben an die ursprüngliche Notiz binden

Aktive Eingabefelder folgen der aktuellen Fassung. Bei paralleler Löschung landet ein ungesicherter Titel in den lokalen Konfliktkopien und verändert keine andere Notiz.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Mehrdeutige Verweise dauerhaft zuordnen

Gleichnamige Treffer sind markiert. Nach der Auswahl lässt sich der Verweis mit Pfad oder Kennung fest zuordnen. Lange Graphtexte werden an der sichtbaren Fläche ausgerichtet. Vor Übernahme per Link ist eine Bestätigung nötig.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Bedienhinweis außerhalb des Notiznetzes anzeigen

Die Erklärung überdeckt keine Knoten. Die Ausgangsansicht und das Zurücksetzen berücksichtigen die verfügbare Zeichenfläche.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Notiznetz per Liste erkunden und Aufgaben gezielt abhaken

Die aufklappbare Liste öffnet alle Knoten per Kennung und erläutert ihre Beziehung zur aktiven Notiz. Die Suche filtert die Liste. Geprüft sind auch gleichnamige Einträge, Umbenennung, leere Treffer, direkte Canvas-Auswahl und Fokus bei laufender Simulation. Aufgaben haben eine eigene 44 × 44 Pixel große Trefferfläche. Die Probe betätigt Aufgabe, Wikilink und Rückverweis getrennt.

## Neue Notizen zwischen lokalen Dateitabs übernehmen

Eine zweite Dateiansicht erhält eine neue Notiz nach dem Speichern. Der Test vergleicht den Titel in der Liste und dem heruntergeladenen JSON. Der Dateiabgleich verwendet die Versions- und Löschlogik des Notizbestands. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Lokaler Raum und Direktverbindung

Der lokale Raum behält seine eigene Anzeige. Zwei getrennte Browserkontexte tauschen zweimal Angebot und Antwort ohne externe ICE-Server aus. Geprüft werden beide Anzeigen bei Antwort, Übernahme, Abbruch und erneutem Aufbau. Chromium muss den echten Nachrichtenkanal öffnen. In WebKit belegt diese Probe den Signalaustausch und den manuellen Abbruch, keine erfolgreiche Datenübertragung.

## Wiederherstellung prüfen

Mit Node.js, Playwright und Chromium in einem frischen, isolierten Browserprofil ausführen. `CHROMIUM_PATH` kann auf eine lokale Chrome-Anwendung zeigen. Der Test lädt die echte HTML-Datei über einen abgefangenen Testursprung, betätigt die Bedienelemente, beendet den Renderer über `Page.crash` und öffnet die App in demselben Profil erneut.

```sh
node tests/session-crash.cjs
node tests/session-crash.cjs --webkit
```

Geprüft wird die Wiederherstellung für den geänderten Artikeltitel. In WebKit wird der Tab geschlossen. Mit der Option `--pages` wird die veröffentlichte Seite abgerufen und mit der lokalen Datei verglichen. Ein zweiter Lauf hält die Datenbank bis zum Absturz in einem neutralen Tab besetzt. So prüft er auch das Zeitfenster vor Abschluss der normalen Speicherung.

## Quellen und Lizenztexte prüfen

Die beiden folgenden Läufe öffnen die Offline-Ansicht mit Touch beziehungsweise Tastatur, vergleichen die aufgeklappten Texte mit den Projektdateien und prüfen Escape, Fokusrückkehr und Linkziel. Das externe Ziel wird lokal abgefangen. Mit `--pages` als letztem Argument prüft der Test die öffentliche Seite und vergleicht die HTML-Datei byteweise.

```sh
node tests/licenses.cjs chromium
node tests/licenses.cjs webkit
```
