# WissensTresor

Ordner/Titel und id:… lösen gleichnamige Ziele auf. Beim Umbenennen werden eindeutige Verweise aktualisiert. Gleichzeitige Bearbeitungen mit gemeinsamem Ausgangsstand können Konfliktkopien erzeugen.

## Bedienung

Notizen lassen sich über die Suche, den Canvas-Graph oder die Tastenkombination Strg bzw. Cmd und K öffnen. Der Markdown-Export sichert eine einzelne Notiz. Das JSON enthält den gesamten lokalen Bestand. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Die Schaltfläche für den Markdown-Export nennt Format und Aktion. Der Test löst den Download per Eingabetaste aus.

Aktive Eingabefelder folgen der aktuellen Fassung. Bei paralleler Löschung landet ein ungesicherter Titel in den lokalen Konfliktkopien und verändert keine andere Notiz.

Gleichnamige Treffer sind markiert. Nach der Auswahl lässt sich der Verweis mit Pfad oder Kennung fest zuordnen. Lange Graphtexte werden an der sichtbaren Fläche ausgerichtet. Vor Übernahme per Link ist eine Bestätigung nötig.

Die Erklärung überdeckt keine Knoten. Die Ausgangsansicht und das Zurücksetzen berücksichtigen die verfügbare Zeichenfläche.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
