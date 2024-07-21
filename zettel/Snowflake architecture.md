---
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
aliases: Star architecture
tags: [note, system-design, database]
---

# Snowflake architecture

Data base architecture approach where a central event [database](database.md) is a source for multiple [Materialised view](Materialised%20view.md) datases which represent different aspect of data.

```mermaid
flowchart
A[Event database] --> B[Materialised view b]
A[Event database] --> C[Materialised view c]
A[Event database] --> D[Materialised view d]
```

To achieve a higher [Throughput](Latency%20Vs%20Throughput.md) a [Chain Replication](Chain%20Replication.md) can be used.

> [!INFO] See
> [database](database.md)
