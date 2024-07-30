---
created: 2024.07.27 11:32
updated: 2024.07.29 10:29
aliases:
  - Shared worker
tags:
  - note
---

# SharedWorker

**Context:** Browser (Client-side JavaScript)

**Purpose:** Shared Workers are similar to Web Workers but are designed to be shared across multiple scripts and windows, including different iframes, tabs, and workers, provided they are from the same origin.

**Characteristics:**

- **Isolation:** Shared Workers also run in their own global context, separate from the main thread and other workers.
- **Communication:** Shared Workers use the `postMessage` method for communication but allow multiple connections via the `connect` event. Each connecting script uses a `MessagePort` to communicate with the shared worker.
- **Sharing:** They can be accessed by multiple scripts and can maintain a shared state, which makes them suitable for tasks that require coordination between different parts of an application.
- **Lifecycle:** Shared Workers exist as long as any script retains a reference to it. They can persist even if the creating script is closed, as long as there are other active connections.

```javaScript
// main.js
const worker = new SharedWorker('worker.js');
worker.port.start();

worker.port.onmessage = (e) => {
  console.log(e.data);
};

worker.port.postMessage([1, 2]);
 
// worker.js
onconnect = (e) => {
  const port = e.ports[0];

  port.addEventListener("message", (e) => {
    const result = e.data[0] + e.data[1];
    port.postMessage(result);
  });

  port.start(); 
};

```

> [!INFO] See
> [Programming](programming.md)
> [Web worker](web-worker.md)
