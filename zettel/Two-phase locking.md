---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Two-phase locking

Is the way to achieve [Serialisability](Serialisability.md). If the same data is read and written and exclusive lock is used.

If **A** have read the data and **B** wants to update it. It must wait for **A**'s transaction to finish.

If **A** have updated data and **B** wants to read. It must wait for **A**'s transaction to finish.

> [!INFO]
> - A difference with [Snapshot isolation](Snapshot%20isolation.md) that it blocks only writes
> - Have nothing in common with [Two-phase commit](Two-phase%20commit.md)


> [!ATTENTION]
> It might easily introduce [Dead lock](Dead%20lock)s

> [!INFO] See
> [System Design](System%20Design.md)
