---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Read after write consistency

Guaranties that if you wrote your data successfully you could read it which is not always a case in [[Snowflake architecture]] when [[Async replication]] is used.

Here *Read data 1* is unsuccessful as it happens before data was synchronised with a replica. So system has an [[Eventual consistency]] but not [[Read after write consistency]]

```mermaid
sequenceDiagram
Client ->> Leader : Write data
Replica --x Client : Read data 1
Leader ->> Replica : Sync data
Replica -->> Client : Read data 2
```

> [!INFO] See
> [[System Design]]
