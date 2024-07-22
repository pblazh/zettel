---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:28
tags: [note, system-design, messaging]
---

# Event sourcing

 An architecture where instead of a final state all the [domain-events](domain-events.md) are stored. This way you can always recreate a state of the [aggregate](aggregate.md) on any time in the past.

To overcame performance issues the state of the model could be stored in a cache or introduced snapshots which record a state of the [aggregate](aggregate.md) at given time.

Also when you use [event-sourcing](event-sourcing.md) you almost certainly obligated to use [CQRS](CQRS)

> [!INFO] See
> [System Design](System%20Design.md)
