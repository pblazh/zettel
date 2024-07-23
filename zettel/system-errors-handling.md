---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.23 11:26
tags: [note, CS, system-design]
---

# System errors handling

Errors could be separated as `retriable` with a counter and `final` and put into a queue, this way an error handling worker could pick an error and retry it one more time.

> [!INFO] See
> [system-design](system-design.md)
> [programming](programming.md)
