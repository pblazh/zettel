---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note]
---

# Aggregate

An aggregate consists from [Entity](Entity.md)s and [Value object](Value%20object.md)s and itself a building block for a [Bounded context](Bounded%20context.md). One entity has to be an aggregate root.

The main property of an Aggregate is a [Transactional transparency](Transactional%20transparency.md) and it be considered to decide what [Entity](Entity.md)s are combined into one aggregate, so it's main reason is to keep entities consistent.

> [!IMPORTANT]
>
> - Aggregate models behavior, not an anemic data model
> - An Aggregate must always be in a consistent state. Protect business invariants inside Aggregate boundaries.
> - It has to be as small as possible.
> - Reference other Aggregates only by id.
> - An only ==one== aggregate could be committed in one transaction.
> - Update other Aggregates using [Eventual consistency](Eventual%20consistency.md)
