---
created: 2024.07.27 11:31
updated: 2024.07.29 10:24
aliases:
  - Web worker
  - Dedicated worker
tags:
  - note
  - javascript
  - programming
---

# WebWorker

**Context:** Browser (Client-side JavaScript)

**Purpose:** Web Workers allow you to run scripts in background threads, separate from the main execution thread of a web application. This is particularly useful for performing computationally expensive tasks without blocking the user interface.

**Characteristics:**
- **Isolation:** Each Web Worker runs in its own global context, which means it does not share state or scope with the main script or other workers.
- **Communication:** Communication between the main thread and Web Workers is done via the `postMessage` method and the `onmessage` event handler. Data is copied rather than shared, which can be inefficient for large data sets.
- **Lifecycle:** Each Web Worker is created by a specific script and is terminated when that script calls the `terminate` method or when the worker finishes executing its code.


```javaScript
// main.js
const worker = new Worker("/worker.js");
worker.postMessage([1, 2]);

worker.addEventListener('message',  (event) => {
    console.log(event.data);
    worker.terminate()
}

// worker.js                        
onmessage = function(e) {
  console.log('Worker: Message received from main script');
  const result = e.data[0] + e.data[1];
  postMessage(result);
}
```

> [!INFO] See
> [Programming](programming.md)
> [Shared worker](shared-worker.md)
