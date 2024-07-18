---
aliases: 
created: 2023.11.12 09:12
updated: 2024.07.17 07:37
tags: [note, system-design, DDD]
---

# Domain events

Is a record of some significant ==business== event in a [Bounded context](Bounded%20context.md) in [DDD](DDD.md)

Each event should contain

- a name which describes what [Aggregate](Aggregate.md) changed
- a timestamp and/or a causal identifier of a source event to be able precisely determine order of events aka [Causal consistency](Causal%20consistency.md)
- enough data to be able to know the changes in the [Aggregate](Aggregate.md) without comparing its state before and after. See [Event sourcing](Event%20sourcing.md)

> [!INFO] See
> [System Design](System%20Design.md)
