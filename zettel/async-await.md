---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.24 09:30
tags:
  - note
  - job-interview
  - javascript
review: 1month
---

# How are async contracts (callbacks, events, async/await, promises) related, and is it possible to eliminate older ones?

Async/await is just a [syntax sugar](syntax%20sugar) for [promises](promise.md). Not everything is possible with async ie `Promis.all`

[Promises](promise.md) on the other hand represent a return value, while callbacks are used for control flow, making it necessary to keep both in certain scenarios.

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
