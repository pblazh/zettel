---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, system-design-task]
---

# Design a key-value store

## Data partition

 Use multiple nodes and [Consistent hashing](Consistent%20hashing.md) or [Rendezvous hashing](Rendezvous%20hashing.md)

## Data replication

## Consistency

Use [Quorum consensus](Quorum%20consensus.md)

## Inconsistency resolution

### Versioning

Each pease of date contains a version which is a pair (Server, Version) if client get the value, update and write is back, version is compared with the one existing on a server if it is the same value is update and version is incremented. If version is different it means the client operates on the obsolete data and updating is rejected forcing the client refetch data and resolve a conflict by itself.

## Handling failures

[Gossip protocol](Gossip%20protocol.md)

[hash tree](hash%20tree.md)

## System architecture diagram

![](key-value-architcture.png)

```mermaid
classDiagram  
class Node{
    Client API
    Conflict resolution
    Replication
    Failure detection
    Failure repair mechanism
    Storage engine
}
```

## Write path

1. Log
2. Write to memory
3. If memory is full dump on a disk

## Read path

1. Read from memory
2. If it was not found in the memory read from the disk [Bloom filter](Bloom%20filter.md)

# Key features

| Feature                      | technique                                                    |
| ---------------------------- | ------------------------------------------------------------ |
| Store big data               | Use consistent hashing and multiple nodes                    |
| [High availability](High%20availability) read   | Data replication                                             |
| [High availability](High%20availability) writes | Versioning and conflict resolution with [Versioning clock](Versioning%20clock.md) |
| Tunable consistency          | [Quorum consensus](Quorum%20consensus.md)                                         |
| Temporal failures            | [Gossip protocol](Gossip%20protocol.md), [Sloppy quorum](Sloppy%20quorum.md)                       |
| Permanent failures           | [Hash tree](Hash%20tree.md)                                                |

> [!INFO] See
> [System Design](System%20Design.md)
