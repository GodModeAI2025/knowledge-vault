# WissensTresor — Markdown-, Artikel- & Knowledge-Graph-Editor

**WissensTresor** ist eine eigenständige HTML-Only-Wissensdatenbank im Stil moderner vernetzter Markdown-Editoren. Alle Notizen, Artikel, Ordner, Tags und Verknüpfungen (`[[Wikilinks]]`) bleiben lokal im Browser — mit interaktivem Force-Directed Knowledge Graph, Backlinks, Befehlspalette (`Cmd/Ctrl+K`) und P2P-Kollaboration.

## Abgedeckte Business-Anwendungskategorien (Top 100)
- Persönliches & Team-Wissensmanagement (PKM / Second Brain)
- Interne Wikis & Dokumentations-Plattformen
- Artikel- & Markdown-Redaktion
- Vernetzte Recherche- & Konzeptarbeit

## Hauptfunktionen
- **Split-Pane Markdown-Editor & Live-Vorschau:** Unterstützt Überschriften, Tabellen, Callouts (`> [!HINWEIS]`, `> [!TIPP]`, `> [!WARNUNG]`), Codeblöcke, interaktive Checklisten, klickbare `[[Wikilinks]]` und `#tags`.
- **Interaktiver Knowledge Graph (HTML5 Canvas):** Kräftebasierte Graph-Simulation mit Zoom, Pan, Knoten-Drag, Such-Hervorhebung und Direkt-Öffnen per Klick.
- **Vault-Explorer & Kontext-Seitenleiste:** Links Ordnerbaum, Volltextsuche und Tag-Filter; rechts automatisch berechnete **Backlinks**, **ausgehende Links** und **Dokument-Gliederung (Outline)**.
- **Befehlspalette (`Cmd/Ctrl+K`):** Blitzschneller Wechsel zwischen Notizen, Ansichten und Aktionen per Tastatur.
- **Import & Export:** Einzelne `.md`-Dateien importieren/exportieren, komplettes Vault-JSON-Backup (mit verlustfreiem Merge) und saubere Druck-/PDF-Ausgabe.
- **4-Schichten P2P-Kollaboration:** `BroadcastChannel` (Multi-Tab), natives WebRTC DataChannel (SDP Copy/Paste + STUN/TURN), URL-Hash-Snapshot und JSON-Merge.

## In einer Minute ausprobieren
1. `index.html` direkt im Browser öffnen.
2. Klicke im Beispiel-Vault auf `[[Wikilinks]]`, wechsle in den **Knowledge Graph** oder drücke `Cmd/Ctrl+K` für die Befehlspalette.
3. Öffne die Datei in einem zweiten Tab und bearbeite eine Notiz, um die Live-Synchronisation zu testen.

## Datenschutz & Lizenz
100 % lokal (`IndexedDB` + `localStorage`-Fallback), null externe Abhängigkeiten, veröffentlicht unter der **MIT-Lizenz** (siehe `LICENSE`).
