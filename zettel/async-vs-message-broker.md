---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:04
tags:
  - note
  - job-interview
  - CS
review: 1 week
---

# When can we use internal async queues and when do we need external queue systems?

Internal async queues are suitable for managing asynchronous operations within the application when restarting mid async is not crucial, while external [queue systems](Message%20broker.md) are preferred for handling distributed systems or when scalability and reliability are important

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [Handling async operations over application restart](async-with-application-restart.md)
