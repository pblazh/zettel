---
aliases: 
created: 2024.07.04 10:04
updated: 2024.07.17 07:37
tags: [note, javascript, programming]
---

# queueMicrotask

queues a [micro-task](micro-task.md) to be executed at a safe time prior to control returning to the browser's event loop.

```javaScript
window.queueMicrotask(() => {
  console.log('later')
});
```

is equivalent to

```javaScript
Promise.resolve().then(() => {
  console.log('later')
});

```

> [!INFO] See
> [Programming](Programming.md)
