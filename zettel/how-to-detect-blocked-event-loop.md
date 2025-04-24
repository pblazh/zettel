---
created: 2025.04.24 12:28
updated: 2025.04.24 12:42
review: 1 day
aliases: ["How to detect blocked event loop. How to block even look?"]
tags:
  - note
  - job-interview
---

# How to detect blocked event loop. How to block even look?

## 1. **Using `node:perf_hooks` (built-in)**

This built-in module can be used to measure event loop delay.

```javaScript
const { monitorEventLoopDelay } = require('node:perf_hooks');

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();

setInterval(() => {
  console.log(`Event loop delay: ${h.mean / 1e6} ms`);
}, 1000);
```

## 2. **Using `blocked-at` Module**

This package helps you detect when the event loop is blocked and also provides stack traces of what caused it.

```javaScript
const blocked = require('blocked-at');

blocked((time, stack) => {
  console.log(`Blocked for ${time}ms, operation started here:`, stack);
}, { threshold: 100 }); // threshold in ms

```

## 3. Using <https://clinicjs.org/>

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
