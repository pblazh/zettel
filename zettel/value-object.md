---
aliases: 
created: 2023.11.12 09:16
updated: 2024.07.26 08:11
tags: [note, system-design, DDD]
---

# Value object

In [DDD](ddd.md) the smallest thing in a system, just a set of one or many values which represents a conceptual **whole**. The main idea that any value object could be substituted with any another value object with the same values.

> [!IMPORTANT]
> Value objects has to be immutable as if you mute values it becomes another object and you have to notify all the holders of all the copies of this value object.

Mostly value objects are combined into an [entity](entity.md)

> [!INFO] See
> [DDD](ddd.md)
