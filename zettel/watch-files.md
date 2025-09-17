---
created: 2025.09.17 15:54
updated: 2025.09.17 15:54
aliases:
  - watch files
tags:
  - note
  - nodejs
  - javascript
---

# Watch files in node.js

`watch` return [async iterator](async-iterator-protocol.md)

```javaScript
import { watch } from "node:fs/promises";

async function main() {
  // Watch a directory (or file)
  const watcher = watch("./my-folder", {
  recursive: true,  // watch subdirectories (not always supported on Linux)
  signal: AbortSignal.timeout(60_000) // auto-stop after 60s
});

  // Async iteration over events
  for await (const event of watcher) {
    console.log("Event:", event.eventType); // e.g., 'rename' or 'change'
    console.log("Filename:", event.filename);
  }
}

main().catch(console.error);
```

> [!INFO] Things to keep in mind:
- `watch()` is **not 100% reliable cross-platform**. Some events may be coalesced or missed.
- If you need more robust watching, libraries like `chokidar` are often used.

> [!INFO] See
> - [watch files](watch-files.md)
> - [Programming](programming.md)
    