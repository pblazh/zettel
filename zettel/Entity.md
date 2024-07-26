---
aliases: 
created: 2023.11.12 09:12
updated: 2024.07.26 08:08
tags: [note, system-design, DDD]
---

# Entity

In [DDD](ddd.md) some entity which aggregates [value objects](value-object.md)s and have an identity. So one entity is not equal to another even all the [value objects](value-object.md) inside are equal. Consider ==User== entity, even if it has the same name and birthdate as another user they are not equal.

Many Entities together form an [aggregate](aggregate.md)

> ![INFO] See
> [DDD](ddd.md)
