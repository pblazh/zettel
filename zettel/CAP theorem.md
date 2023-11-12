---
created: 2022.08.02_03:54:19
updated: 2023.07.25_06:29:34
date created: 2023.07.28 08:32
date modified: 2023.11.12 10:10
---

#note #CS #system-design

# CAP theorem

> Only maximum two of those properties could be provided by distributed system

### [[Consistency]]

All clients see the same data at the same time no matter which node they are connected to

### [[Availability]]

All clients will be responded no matter if some nodes are down

### [[Partition tolerance]]

System continues to operate even if connection between some nodes is down

#### Example

```mermaid
flowchart LR
B <--> A
A x--x C
C x--x B
```

If we have a partitioned system then we have to chose one of the other properties: **Availability** or **Consistency**.

If C goes down we could select **Availability** over **Consistency** and allow reading a possibly obsolete data from A or chose **Consistency** over **Availability** and block all the operations until **C** is up

> [!INFO] See
> [[System Design]]
