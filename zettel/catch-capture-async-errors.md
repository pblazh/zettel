---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:53
review: 3 weeks
tags: [note, job-interview, javascript]
---

# When does try/catch capture async errors and when does it not?

Try/catch captures async errors within the same event loop iteration, but not across multiple iterations. So basically it does not catch after any of scheduled [macro tasks|](micro-and-macro-tasks-order.md) execution

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
