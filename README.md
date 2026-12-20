# WissensTresor

Ordner/Titel und id:… lösen gleichnamige Ziele auf. Beim Umbenennen werden eindeutige Verweise aktualisiert. Gleichzeitige Bearbeitungen mit gemeinsamem Ausgangsstand können Konfliktkopien erzeugen.

## Bedienung

Notizen lassen sich über die Suche, den Canvas-Graph oder die Tastenkombination Strg bzw. Cmd und K öffnen. Der Markdown-Export sichert eine einzelne Notiz. Das JSON enthält den gesamten lokalen Bestand. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Die Schaltfläche für den Markdown-Export nennt Format und Aktion. Der Test löst den Download per Eingabetaste aus.

Aktive Eingabefelder folgen der aktuellen Fassung. Bei paralleler Löschung landet ein ungesicherter Titel in den lokalen Konfliktkopien und verändert keine andere Notiz.

Gleichnamige Treffer sind markiert. Nach der Auswahl lässt sich der Verweis mit Pfad oder Kennung fest zuordnen. Lange Graphtexte werden an der sichtbaren Fläche ausgerichtet. Vor Übernahme per Link ist eine Bestätigung nötig.

Die Erklärung überdeckt keine Knoten. Die Ausgangsansicht und das Zurücksetzen berücksichtigen die verfügbare Zeichenfläche.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft die Speicherung, die Zeichenfläche des Notiznetzes, das Lesen von Dateien und die Komprimierung für geteilte Links.

Der WebRTC-Test verbindet zwei Endpunkte im selben Browser. Prüfe die Verbindung mit anderen Geräten und Netzwerken vor der gemeinsamen Sitzung separat.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **Notizen und Verweise zählen** (`count_notes`) – „Wie viele Notizen und Wikilinks enthält mein WissensTresor?“ Die Abfrage liefert zwei Zahlen. Titel, Texte und Linkziele sind nicht enthalten.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Die App vergleicht die lokale Kopie mit der IndexedDB und lädt den neueren gespeicherten Stand. Kontrolliere nach dem Öffnen deinen Artikel und seine Links. Noch unbestätigte Eingaben können fehlen. Die Wiederherstellung setzt voraus, dass die Website-Daten noch vorhanden sind.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
