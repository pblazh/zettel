---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Sloppy quorum

Some time you have to have a higher availability instead of reliable consistency. See [CAP theorem](CAP%20theorem.md)

You have an additional DB. So when a dedicated DB is down, you write data on that additional DB and when the dedicated one restored, get data from temp and resend it.

Downside is that write is successful but it's not really stored in a dedicated DB

> [!INFO] See
> [Replication](Replication.md)
