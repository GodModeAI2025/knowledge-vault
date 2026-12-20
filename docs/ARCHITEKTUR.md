# Architektur & Datenfluss — WissensTresor

## Komponenten
1. **Vault-Store:** Hält `notes[]` und `folders[]`. Jeder Schreibvorgang speichert asynchron in `IndexedDB` und synchronisiert optional per `BroadcastChannel` / WebRTC.
2. **Link- & Tag-Index:** Wird dynamisch aus dem Markdown-Inhalt geparst, sodass Backlinks, Outgoing Links, Tag-Cloud und Knowledge Graph stets konsistent bleiben.
3. **Graph-Renderer:** Nutzt eine leichtgewichtige Kräftesimulation mit konvergierender Dämpfung und Welt-zu-Bildschirm-Koordinatentransformation (`panX, panY, zoom`).
4. **Kollaborationsschicht:** Synchronisiert den Vault-Zustand über `BroadcastChannel`, WebRTC DataChannel oder komprimierten URL-Hash. Konflikte werden pro Notiz über `updatedAt` aufgelöst.

## Speicherprüfung nach einem Tab-Abbruch

Die App schreibt für den schnellen Wiederanlauf zuerst eine lokale Kopie und zusätzlich eine Fassung in IndexedDB. Beim Laden wird der jüngere Stand anhand von `storedAt` gewählt. Der synchrone Speicher ist begrenzt. Ist er voll, kann der zuletzt noch ausstehende Schreibvorgang unterbrochen werden. Keine der beiden Kopien ersetzt eine getrennt aufbewahrte Sicherung.
