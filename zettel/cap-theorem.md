---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.21 09:34
tags: [note, CS, system-design]
---

# CAP theorem

> Only maximum two of those properties could be provided by distributed system

## [Consistency](Consistency)

All clients see the same data at the same time no matter which node they are connected to

## [Availability](High%20availability)

All clients will be responded no matter if some nodes are down

## [Partition tolerance](Partition%20tolerance)

System continues to operate even if connection between some nodes is down

### Example

```mermaid
flowchart LR
B <--> A
A x--x C
C x--x B
```

If we have a partitioned system then we have to chose one of the other properties: **Availability** or **Consistency**.

If C goes down we could select **Availability** over **Consistency** and allow reading a possibly obsolete data from A or chose **Consistency** over **Availability** and block all the operations until **C** is up

> [!INFO] See
> [System Design](System%20Design.md)
