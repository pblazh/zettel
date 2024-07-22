---
aliases: 
created: 2024.04.01 07:35
updated: 2024.07.22 12:52
tags: [note, hint, javascript, nodejs]
---

# Node exec vs spawn

Spawn streams the data returned by the child process

Exec buffers the data (up to 1MB) wait for child process to finish and only then pass it back

> [!INFO] See
> [hints](hints.md)
