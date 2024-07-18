---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-bit]
---

# Block server

To store big changing files they are split into the separate chunks. Each chunk is processed and stored separately. This way to update a changed file you have only send changed chunks. When file is being downloaded block server collects all the blocks and glue them together

> [!INFO] See
> [Rope](Rope) structure
> [System Design](System%20Design.md)
