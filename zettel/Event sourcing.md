---
created: 2022.09.13_11:02:15
updated: 2023.07.25_06:28:17
---

#note #system-design #messaging

# Event sourcing

 An architecture where instead of a final state all the [[Domain events]] are stored. This way you can always recreate a state of the [[Aggregate]] on any time in the past.

To overcame performance issues the state of the model could be stored in a cache or introduced snapshots which record a state of the [[Aggregate]] at given time.

Also when you use [[Event sourcing]] you almost certainly obligated to use [[CQRS]]

> [!INFO] See
> [[System Design]]