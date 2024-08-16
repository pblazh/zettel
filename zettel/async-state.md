---
created: 2024.08.16 10:10
updated: 2024.08.16 10:19
review: 1 day
aliases: ["async-state"]
tags:
  - note
  - job-interview
---

# How can we associate some state (collection or data structure) with the chain of async calls?

By utilising a state machine that tracks the progress and data across asynchronous operations and reflects a current state of a system.

Another is construct a chain of promises by utilising [Promise.all](promise-all.md) , promise.race, etc

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
