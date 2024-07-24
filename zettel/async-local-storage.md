---
created: 2024.07.24 05:14
updated: 2024.07.24 06:19
aliases:
  - AsyncLocalStorage
tags:
  - note
  - programming
  - nodejs
  - javascript
---

# AsyncLocalStorage

**AsyncLocalStorage** is a feature that allows you to maintain context across asynchronous operations. This is particularly useful in web servers and other asynchronous environments where you want to track a request across multiple layers of execution.

```javaScript
const { AsyncLocalStorage } = require('node:async_hooks')

// module one
const asyncLocalStorage = new AsyncLocalStorage()

function logWithContext(msg) {
  const context = asyncLocalStorage.getStore()
  console.log(`${context.id}: ${msg}`)
}

// module two
function doInContext(name) {
  logWithContext(`Starting request ${name}`)
  setTimeout(() => {
    logWithContext(`Continuing request ${name}`)
  }, 100)
}

asyncLocalStorage.run({ id: '123' }, doInContext, 'One')

```

> [!IMPORTANT] Attention
> They say performance is **30-40% worse** with async_hooks
> There is a new standard coming **AsyncContext**

> [!INFO] See
> [Async Resource](async-resource.md)
