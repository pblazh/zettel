---
aliases: 
created: 2023.11.12 09:12
updated: 2024.07.17 07:37
tags: [note, system-design, DDD]
---

# Entity

In [[DDD]] some entity which aggregates [[Value object]]s and have an identity. So one entity is not equal to another even all the [[Value object]]s inside are equal. Consider ==User== entity, even if it has the same name and birthdate as another user they are not equal.

Many Entities together form an [[Aggregate]]
