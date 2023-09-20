---
created: 2023.09.20_09:51:19
updated: 2023.09.20_10:34:15
---

#note #system-design

# Concurrent write

A situation when data is [[Concurrency|concurrently]] sent on multiple replicas.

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
[[Multileader replication]]