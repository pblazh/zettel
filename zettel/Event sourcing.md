---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, messaging]
---

# Event sourcing

 An architecture where instead of a final state all the [[Domain events]] are stored. This way you can always recreate a state of the [[Aggregate]] on any time in the past.

To overcame performance issues the state of the model could be stored in a cache or introduced snapshots which record a state of the [[Aggregate]] at given time.

Also when you use [[Event sourcing]] you almost certainly obligated to use [[CQRS]]

> [!INFO] See
> [[System Design]]
