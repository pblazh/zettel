---
created: 2023.07.29_12:11:42
updated: 2023.07.29_12:16:28
aliases:
    - Async replication
    - Sync replication
---

#note #system-design #database

# Async replication

Approach when [[Leader based replication]] a leader [[Database]] replicated on replicas not immediately after write but later in a batch. Widely used to replicate [[Materialised view]]s onto [[Warehouse]]s

In contrast [[Async replication|Sync replication]] means that updated data is sent immediately to replicas.

What to chose what type of consistency required [[Eventual consistency]] or [[Strict consistency]]. See [[CAP theorem]].

> [!INFO] See
> [[Database]]
> [[System Design]]