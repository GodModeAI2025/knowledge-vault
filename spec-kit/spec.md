# Produktspezifikation — WissensTresor

## 1. Zielsetzung
Bereitstellung eines schnellen, vernetzten Markdown-Artikel- und Wissens-Editors als einzelne HTML-Datei ohne Installation.

## 2. User Stories
- **US-01:** Als Autor möchte ich Markdown schreiben und gleichzeitig eine saubere Vorschau mit Tabellen, Callouts, Checklisten und Codeblöcken sehen.
- **US-02:** Als Wissensarbeiter möchte ich Notizen über `[[Wikilinks]]` verknüpfen; ein Klick auf einen nicht existierenden Link legt die Zielnotiz automatisch an.
- **US-03:** Als Rechercheur möchte ich in der rechten Seitenleiste alle Backlinks, ausgehenden Links und die Überschriften-Gliederung sehen.
- **US-04:** Als visueller Denker möchte ich mein gesamtes Netzwerk in einem interaktiven Knowledge Graph erkunden, zoomen, verschieben und nach Begriffen filtern.
- **US-05:** Als Power-User möchte ich per `Cmd/Ctrl+K` blitzschnell Notizen suchen oder Befehle ausführen.
- **US-06:** Als Teammitglied möchte ich Notizen live per P2P teilen und als `.md` oder Vault-JSON exportieren/importieren.

## 3. Datenmodell (`schemaVersion: 1`)
- `notes[]`: `{ id, title, folder, content, updatedAt, createdAt }`
- `folders[]`: `string[]`

## 4. Randfälle
- Umbenennen einer Notiz aktualisiert den Titel; Wikilinks werden case-insensitiv aufgelöst.
- Zirkuläre Wikilinks (`A -> B -> A`) werden im Graph stabil ohne Endlosschleife gerendert.
