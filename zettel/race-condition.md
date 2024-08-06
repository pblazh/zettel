---
aliases:
  - Race condition
created: 2024.07.04 09:21
updated: 2024.08.06 02:13
tags:
  - note
  - job-interview
  - CS
---

# What is a race condition, and how can we avoid it?

A race condition occurs when multiple processes access and manipulate shared data concurrently, leading to unpredictable outcomes.

The best way to avoid it is to not share resources. Instead, use local copies or implement mutual exclusion. However if it is inevitable , we can use synchronisation mechanisms like [spinlock](spinlock.md) or [semaphore](semaphore.md).

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
