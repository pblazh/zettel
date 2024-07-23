---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.23 11:19
tags: [note, system-design, database]
---

# Two-phase locking

Is the way to achieve [serialisability](serialisability.md). If the same data is read and written and exclusive lock is used.

If **A** have read the data and **B** wants to update it. It must wait for **A**'s transaction to finish.

If **A** have updated data and **B** wants to read. It must wait for **A**'s transaction to finish.

> [!INFO]
> - A difference with [snapshot-isolation](snapshot-isolation.md) that it blocks only writes
> - Have nothing in common with [two-phase-commit](two-phase-commit.md)


> [!ATTENTION]
> It might easily introduce [Dead lock](Dead%20lock)s

> [!INFO] See
> [system-design](system-design.md)
