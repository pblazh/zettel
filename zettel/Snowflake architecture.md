---
created: 2023.07.28_09:27:49
updated: 2023.07.29_07:03:55
aliases: Star architecture
---

#note #system-design #database

# Snowflake architecture

Data base architecture approach where a central event [[Database]] is a source for multiple [[Materialised view]] datases which represent different aspect of data.

```mermaid
flowchart
A[Event database] --> B[Materialised view b]
A[Event database] --> C[Materialised view c]
A[Event database] --> D[Materialised view d]
```

> [!INFO] See
> [[Database]]