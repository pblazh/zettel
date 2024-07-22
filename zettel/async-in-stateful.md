---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.22 12:22
tags:
  - note
  - job-interview
  - javascript
review: 1 month
---

# What are the main problems of handling state in asynchronous code in a stateful application?

- [race-condition](race-condition.md)
- Inconsistent state
	- [acid](acid.md) principles are applicable to the application as well
- Rolling back in case errors
	- [Saga pattern](Saga%20pattern.md)
- handling [application restart](async-with-application-restart.md)

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
