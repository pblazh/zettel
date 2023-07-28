---
created: 2022.09.13_11:02:15
updated: 2023.07.25_06:30:37
---

#note #system-design #DDD

# Entity

In [[DDD]] some entity which aggregates [[Value object]]s and have an identity. So one entity is not equal to another even all the [[Value object]]s inside are equal. Consider ==User== entity, even if it has the same name and birthdate as another user they are not equal.

Many Entities together form an [[Aggregate]]
