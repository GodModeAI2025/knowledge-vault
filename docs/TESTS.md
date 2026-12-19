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
