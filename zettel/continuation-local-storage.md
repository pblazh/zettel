---
created: 2024.07.24 04:52
updated: 2024.07.24 05:25
review: 1 day
aliases: ["continuation"]
tags:
  - note
  - job-interview
---

# What is CLS (ContinuationLocalStorage), and do we have a modern substitution for this async technique in Node?

Continuation Local Storage (CLS), now known as [AsyncLocalStorage](async-local-storage.md) in [Node](Node.md), is a feature that allows you to maintain context across asynchronous operations. This is particularly useful in web servers and other asynchronous environments where you want to track a request across multiple layers of execution.

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [AsyncLocalStorage](async-local-storage.md)
> [Async Resource](async-resource.md)
