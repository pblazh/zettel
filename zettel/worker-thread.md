---
created: 2024.07.27 11:33
updated: 2024.07.29 10:45
aliases:
  - WorkerThread
tags:
  - note
---

# Worker Threads

**Context:** [Node](node.md) (Server-side JavaScript)

**Purpose:** Worker Threads provide a mechanism for running JavaScript in parallel threads in a [Node](node.md) environment. They are used to perform CPU-intensive JavaScript operations without blocking the event loop.

**Characteristics:**

- **Isolation:** Each Worker Thread runs in its own isolated JavaScript execution environment, which means it has its own event loop, `global` object, and context.
- **Communication:** Communication between the main thread and Worker Threads is achieved through `MessagePort` and `postMessage`, similar to [Web Workers](web-worker.md), allowing data to be transferred (including transferables like `ArrayBuffer`).
- **Concurrency:** They enable true parallel execution of JavaScript code, which can significantly improve performance for CPU-bound tasks.
- **Lifecycle:** Worker Threads can be created and terminated programmatically using the `Worker` class. The parent thread can listen to events such as `exit` and `error` to manage the lifecycle of worker threads.

> [!INFO] See
 [[Programming]]
> [Web worker](web-worker.md)
> [Shared worker](shared-worker.md)
