---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:51
tags: [note, job-interview, javascript]
---

# What are the main problems of handling state in asynchronous code in a stateful application?

- [[race-condition]]
- Inconsistent state
	- [[ACID]] principles are applicable to the application as well
- Rolling back in case errors
	- [[Saga pattern]]
- handling [[async-with-application-restart|application restart]]

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
