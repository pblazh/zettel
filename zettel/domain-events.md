---
aliases: 
created: 2023.11.12 09:12
updated: 2024.07.22 12:27
tags: [note, system-design, DDD]
---

# Domain events

Is a record of some significant ==business== event in a [bounded-context](bounded-context.md) in [ddd](ddd.md)

Each event should contain

- a name which describes what [aggregate](aggregate.md) changed
- a timestamp and/or a causal identifier of a source event to be able precisely determine order of events aka [causal-consistency](causal-consistency.md)
- enough data to be able to know the changes in the [aggregate](aggregate.md) without comparing its state before and after. See [event-sourcing](event-sourcing.md)

> [!INFO] See
> [System Design](System%20Design.md)
