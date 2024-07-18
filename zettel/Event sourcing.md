---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, messaging]
---

# Event sourcing

 An architecture where instead of a final state all the [Domain events](Domain%20events.md) are stored. This way you can always recreate a state of the [Aggregate](Aggregate.md) on any time in the past.

To overcame performance issues the state of the model could be stored in a cache or introduced snapshots which record a state of the [Aggregate](Aggregate.md) at given time.

Also when you use [Event sourcing](Event%20sourcing.md) you almost certainly obligated to use [CQRS](CQRS)

> [!INFO] See
> [System Design](System%20Design.md)
