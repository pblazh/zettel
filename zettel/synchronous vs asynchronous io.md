---
aliases: 
created: 2024.06.30 01:27
updated: 2024.07.21 08:18
tags:
  - note
  - job-interview
  - nodejs
  - javascript
review: 1 week
---

# When can we use synchronous versions of file operations `node:fs`instead of asynchronous ones, and what should we look for when making such a decision?

Synchronous file operations can be used when the program flow depends on the file operation's result immediately, and when blocking the event loop is not a concern. Consider using synchronous operations for simpler scripts or when handling critical file operations that must be executed sequentially or readability matters more then scalability.

However, avoid synchronous operations for performance-critical applications or when scalability is a concern.

> [!INFO] See
