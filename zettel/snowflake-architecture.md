---
created: 2023.08.25 08:54
updated: 2024.07.23 11:28
aliases: Star architecture
tags: [note, system-design, database]
---

# Snowflake architecture

Data base architecture approach where a central event [database](database.md) is a source for multiple [materialised-view](materialised-view.md) datases which represent different aspect of data.

```mermaid
flowchart
A[Event database] --> B[Materialised view b]
A[Event database] --> C[Materialised view c]
A[Event database] --> D[Materialised view d]
```

To achieve a higher [Throughput](latency-vs-throughput.md) a [chain-replication](chain-replication.md) can be used.

> [!INFO] See
> [database](database.md)
