---
created: 2024.07.05 10:17
updated: 2024.07.17 06:53
tags: [note, job-interview, javascript]
---

# How can we write code to avoid blocking the [[Event loop]]?

- By using asynchronous functions ie `fs.read` instead off `fs.readSync`. See [[synchronous vs asynchronous io]]
- By utilising setTimeout setImmediate
- By utilising threads


> [!INFO] See
[[Задачи на собеседованиях. Event loop]]
[[micro and macro tasks order]]
