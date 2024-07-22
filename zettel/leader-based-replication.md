---
created: 2023.10.09 11:50
updated: 2024.07.22 12:44
aliases:
    - Leader based replication
    - Master-slave replication
    - Active-passive replication
tags: [note, system-design, database]
---

# Leader based replication

Read is allowed from anywhere writes are allowed only on a *Leader*. See [SQRS](SQRS)

```mermaid
flowchart
A[Leader] --> B[Replica b]
A[Leader] --> C[Replica c]
A[Leader] --> D[Replica d]
```


> [!INFO] See
> [replication](replication.md)
> [multileader-replication](multileader-replication.md)
> [System Design](System%20Design.md)
> [database](database.md)
