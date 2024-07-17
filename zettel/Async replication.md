---
created: 2023.08.25 08:54
updated: 2024.07.17 03:38
aliases:
    - Async replication
    - Sync replication
tags: [note, system-design, database]
---

# Async replication

Approach when [[Leader based replication]] a leader [[Database|database]] replicated on replicas not immediately after write but later in a batch. Widely used to replicate [[Materialised view]]s onto [[Warehouse]]s

In contrast the [[Async replication|Sync replication]] means that updated data is sent immediately to replicas.

What to chose what type of consistency required [[Eventual consistency|eventual]] or [[Strict consistency]]. See [[CAP theorem]].

> [!INFO] See
> [[Database]]
> [[System Design]]
