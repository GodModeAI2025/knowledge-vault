# Technischer Umsetzungsplan — WissensTresor

## 1. Architektur
Einzeldatei `index.html` mit:
- **Zero-Dep Markdown-Engine:** Zeilenbasierter Block-Parser (Überschriften, Tabellen, Fenced Codeblocks, Callouts, Checklisten, Listen, Absätze) + Inline-Parser (Fett, Kursiv, Code, Links, `[[Wikilinks]]`, `#tags`).
- **Graph-Engine:** Force-Directed-Layout auf `HTMLCanvasElement` (Coulomb-Abstoßung, Hooke-Federkräfte, Dämpfung, Hit-Testing, Pan/Zoom-Transform).
- **Persistenz:** `IndexedDB` (`wissenstresor_db_v1`) + `localStorage`-Fallback.
- **Kollaboration:** `BroadcastChannel` + WebRTC DataChannel + URL-Hash gzip Snapshot + Last-Write-Wins Merge.

## 2. Verwendete Web-APIs
- `IndexedDB`, `localStorage`
- `HTMLCanvasElement` (2D Context + `requestAnimationFrame`)
- `BroadcastChannel`, `RTCPeerConnection`, `RTCDataChannel`
- `CompressionStream` / `DecompressionStream`
- `FileReader`, `Blob`, `<dialog>`
