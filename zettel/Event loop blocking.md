---
aliases: 
created: 2024.07.05 10:17
updated: 2024.07.21 08:24
tags:
  - note
  - job-interview
  - javascript
review: 4 days
---

# How can we write code to avoid blocking the [Event loop](Event%20loop.md)?

- By using asynchronous functions ie `fs.read` instead off `fs.readSync`. See [synchronous vs asynchronous io](synchronous%20vs%20asynchronous%20io.md)
- By utilising setTimeout setImmediate
- By utilising threads


> [!INFO] See
[Задачи на собеседованиях. Event loop](Задачи%20на%20собеседованиях.%20Event%20loop)
[micro-and-macro-tasks-order](micro-and-macro-tasks-order.md)
