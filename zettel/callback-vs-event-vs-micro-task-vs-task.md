---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:52
tags:
  - note
  - job-interview
  - javascript
review: 1 week
---

# What is the difference between async contracts: callbacks, events, async/await, promises, etc.?

- Callbacks are just functions, and they are executed in a current call stack
- async/await is syntactic sugar for promises. And promises are called [microstask](micro-and-macro-tasks-order.md) and they are scheduled for later but but in an ongoing [Event loop](Event%20loop.md) iteration
- events are [macro-tasks](macro-task.md) and they are scheduled on the future [Event loop](Event%20loop.md) interations

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
