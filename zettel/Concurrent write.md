---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# Concurrent write

A situation when data is [concurrently](Concurrency.md) sent on multiple replicas.

```mermaid
sequenceDiagram
actor Client_1 as Client N1
participant DB_1 as Database N1
participant DB_2 as Database N2
actor Client_2 as Client N2

Client_1 -->> DB_1 : Record N1
Client_2 -->> DB_2 : Record N2
Client_1 -->> DB_2 : Record N1
Client_2 -->> DB_1 : Record N2
```

Here on the **database N1** the **record N2** overwrites record N1 where on **database N2** the **record N1** win

> [!INFO] See
[Multileader replication](Multileader%20replication.md)
