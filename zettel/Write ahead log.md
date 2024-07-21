---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Write ahead log

Used in databases. Before everything else just write data down into an unordered log. So just in case of eventual crash [database](database.md) can restore a correct state. This thing is mostly wright only as speed of recover usually is not important.

> [!INFO] See
> [System Design](System%20Design.md)
> [database](database.md)
