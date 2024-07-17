---
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
aliases: Star architecture
tags: [note, system-design, database]
---

# Snowflake architecture

Data base architecture approach where a central event [[Database]] is a source for multiple [[Materialised view]] datases which represent different aspect of data.

```mermaid
flowchart
A[Event database] --> B[Materialised view b]
A[Event database] --> C[Materialised view c]
A[Event database] --> D[Materialised view d]
```

To achieve a higher [[Latency Vs Throughput|Throughput]] a [[Chain Replication]] can be used.

> [!INFO] See
> [[Database]]
