---
created: 2022.08.24_02:37:09
updated: 2023.07.25_06:28:19
---

#note #CS #system-design #system-design-bit

# Block server

To store big changing files they are split into the separate chunks. Each chunk is processed and stored separately. This way to update a changed file you have only send changed chunks. When file is being downloaded block server collects all the blocks and glue them together

> [!INFO] See
> [[Rope]] structure
> [[System Design]]
