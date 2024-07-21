---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, system-design, system-design-bit, database]
---

# Cache

## Cache aside

Application is fully responsible on updating and using a cache

```mermaid
sequenceDiagram

participant Cache
participant App
participant DB

Note over App: Read missed 1
App --x Cache: Read 1
DB ->> App: Read 1
App ->> Cache: Write 1
App ->> DB: Write 1

Note over App: Read present 1
App ->> Cache: Read 1

Note over App: Write 2
App ->> Cache: Write 2
App ->> DB: Write 2
```

## Read through

Data is read from cache and if missed it is responsibility of a cache to request DB.

```mermaid
sequenceDiagram

participant App
participant Cache
participant DB

App --x Cache: Request missed
Cache ->> DB: Read
DB ->> Cache: Write

Cache ->> App: Return updated
```

## Write through

Data is written to cache and immediately to a main storage.

*Downside* is that there are as much writes to the storage as to cache.

```mermaid
sequenceDiagram

participant App
participant Cache
participant DB

App ->> Cache: Write 1
Cache ->> DB: Write 1

App ->> Cache: Write 2
Cache ->> DB: Write 2
```

## Write back

## Write deferred

Data is written only to cache. And then at some point cache is synced with a main storage.

*Downside* is what in case of crash data might be lost.

```mermaid
sequenceDiagram

participant App
participant Cache
participant DB

App ->> Cache: Write 1
App ->> Cache: Write 2

Cache ->> DB: Write 1, 2
```

## Write around

Data is written only to a main storage and cache is updated eventually by [Cache eviction policy](#Cache%20eviction%20policy)

```mermaid
sequenceDiagram

participant Cache
participant App
participant DB

App ->> DB: Write 1
App ->> DB: Write 2

App --X Cache: Read 1
App --X Cache: Read 2

DB ->> Cache: Update 1, 2

App ->> Cache: Read 1
App ->> Cache: Read 2
```

## Cache eviction policy

The policy by which values get evicted or removed from a cache. Popular cache eviction policies include [LRU](LRU) (least-recently used), [FIFO](FIFO) (first in first out), and [LFU](LFU) (least-frequently used).

> [!INFO] See
> [Write ahead log](Write%20ahead%20log.md)
> [System Design](System%20Design.md)
> [database](database.md)
