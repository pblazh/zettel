---
created: 2023.07.29_09:20:20
updated: 2023.07.29_12:09:18
aliases:
    - Leader based replication
    - Master-slave replication
    - Active-passive replication
---

#note #system-design #database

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