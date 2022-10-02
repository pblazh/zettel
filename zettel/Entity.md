---
created: 2022.09.01
---

#note #system-design #DDD

# Entity

Some entity which aggregates [[Value object]]s and have an identity. So one entity is not equal to enother even all the [[Value object]]s inside are equal. Consider ==User== entity, even if it has the same name and birthdate as another user they are not equal.

Many Entities together form an [[Aggregate]]

