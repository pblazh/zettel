---
created: 2023.10.09 11:50
updated: 2024.07.17 06:53
aliases:
    - Leader based replication
    - Master-slave replication
    - Active-passive replication
tags: [note, system-design, database]
---

# Leader based replication

Read is allowed from anywhere writes are allowed only on a *Leader*. See [[SQRS]]

```mermaid
flowchart
A[Leader] --> B[Replica b]
A[Leader] --> C[Replica c]
A[Leader] --> D[Replica d]
```


> [!INFO] See
> [[Replication]]
> [[Multileader replication]]
> [[System Design]]
> [[Database]]
