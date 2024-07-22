---
created: 2024.03.28 05:10
updated: 2024.07.22 12:52
aliases:
  - Worker thread
  - Node thread
tags: [note, hint, javascript, nodejs]
---

# Node workers

Even though technically [worker threads](node-workers.md) are [threads](Thread) they do not share common [javascript](javascript.md) [heap](heap) .

```js
const {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} = require("node:worker_threads");

const fibonacci = require("./fibonacci");

if (isMainThread) {
  module.exports = function (n) {
    return new Promise((res, rej) => {
      const worker = new Worker(__filename, {
        workerData: n,
      });

      worker.on("message", res);
      worker.on("error", rej);
      worker.on("exit", (exitCode) => {
        if (exitCode) rej(exitCode);
      });
    });
  };
}

if (!isMainThread) {
  // parentPort is available in mainThread wia worken.on("message")
  parentPort.postMessage(fibonacci(workerData));
}
```

## Environment

```js
worker.setEnvironmentData(key[, value])
worker.getEnvironmentData(key)
```

> [!INFO] See
[node-messaging](node-messaging.md)
 [hints](hints.md)
