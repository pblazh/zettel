---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:04
tags:
  - note
  - job-interview
  - javascript
review: 1 day
---

# How can we handle long-running async operations?

**Processes may exit, results may become obsolete, etc**

One way is by utilising [Write ahead log](Write%20ahead%20log.md) for requested operations to resurrect them after restart. In such case you have to ensure [Idempotence](Idempotence.md) of operations.

Another way is to spin off a separate [Process](Process) for such tasks and use some kind of [IPC](IPC) to handle data

However in real life the best approach is to to store job requests into a [database](database.md) or better a [Message broker](Message%20broker.md) system like [RabbitMQ](RabbitMQ.md) and then let a dedicated worker process to pick up and execute these requests asynchronously.

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
