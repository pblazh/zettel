---
created: 2024.07.27 11:25
updated: 2024.07.27 11:39
aliases:
  - Web Worker vs Shared Worker vs Worker Thread
tags:
  - note
  - job-interview
  - javascript
  - nodejs
---

# Describe the differences between Web Workers, Shared Workers, and Worker Threads

Web Workers, Shared Workers, and Worker Threads are all methods used to perform background tasks in JavaScript, but they have different use cases, characteristics, and operational contexts.

## Web Workers

Run in a browser in its own global context, which means it does not share state or scope with the main script or other workers.

Communication between the main thread and Web Workers is done via the `postMessage` method and the `onmessage` event handler. Data is copied rather than shared, which can be inefficient for large data sets.

## Shared Workers

Shared Workers are similar to Web Workers but are designed to be shared across multiple scripts and windows, including different iframes, tabs, and workers, provided they are from the same origin.

Each connecting script uses a `MessagePort` to communicate with the shared worker.

They can be accessed by multiple scripts and can maintain a shared state, which makes them suitable for tasks that require coordination between different parts of an application.

## Worker Threads

Worker Threads provide a mechanism for running JavaScript in parallel threads in a [Node](node.md) environment. They are used to perform CPU-intensive JavaScript operations without blocking the event loop.

Each Worker Thread runs in its own isolated JavaScript execution environment, which means it has its own event loop, `global` object, and context.

Communication between the main thread and Worker Threads is achieved through `MessagePort` and `postMessage`, similar to Web Workers, allowing data to be transferred (including transferables like `ArrayBuffer`).

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [Web worker](web-worker.md)
> [Shared worker](shared-worker.md)
> [Worker thread](worker-thread.md)
