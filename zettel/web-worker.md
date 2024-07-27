---
created: 2024.07.27 11:31
updated: 2024.07.27 11:33
aliases: ["Web worker"]
tags:
  - note
---

# WebWorker

**Context:** Browser (Client-side JavaScript)

**Purpose:** Web Workers allow you to run scripts in background threads, separate from the main execution thread of a web application. This is particularly useful for performing computationally expensive tasks without blocking the user interface.

**Characteristics:**

- **Isolation:** Each Web Worker runs in its own global context, which means it does not share state or scope with the main script or other workers.
- **Communication:** Communication between the main thread and Web Workers is done via the `postMessage` method and the `onmessage` event handler. Data is copied rather than shared, which can be inefficient for large data sets.
- **Concurrency:** They enable concurrent execution, improving performance for heavy calculations or tasks.
- **Lifecycle:** Each Web Worker is created by a specific script and is terminated when that script calls the `terminate` method or when the worker finishes executing its code.


> [!INFO] See
