---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.22 10:30
tags:
  - note
  - job-interview
  - javascript
review: 2 months
---

# Provide use cases for `Promise.race`, `Promise.all`, and `Promise.allSettled`

`Promise.race` can be used when we want to perform multiple asynchronous operations and only need the result of the first one to complete.

`Promise.all` is useful when we need to wait for all promises to resolve before proceeding.

`Promise.allSettled` is handy when we want to handle multiple promises concurrently and need to know their final state regardless of success or failure.

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [promise](promise.md)
> [promise-all](promise-all.md)
> [promise.finally](promise.finally.md)
