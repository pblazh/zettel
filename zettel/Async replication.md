---
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
aliases:
    - Async replication
    - Sync replication
tags: [note, system-design, database]
---

# Async replication

Approach when [Leader based replication](Leader%20based%20replication.md) a leader [database](Database.md) replicated on replicas not immediately after write but later in a batch. Widely used to replicate [Materialised view](Materialised%20view.md)s onto [Warehouse](Warehouse.md)s

In contrast the [Sync replication](Async%20replication.md) means that updated data is sent immediately to replicas.

What to chose what type of consistency required [eventual](Eventual%20consistency.md) or [Strict consistency](Strict%20consistency). See [CAP theorem](CAP%20theorem.md).

> [!INFO] See
> [Database](Database.md)
> [System Design](System%20Design.md)
