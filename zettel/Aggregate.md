---
aliases:
  - Agregate
created: 2023.07.28 08:32
updated: 2024.07.26 08:15
tags:
  - note
---

# Aggregate

An aggregate consists from [entity](entity.md)s and [value-object](value-object.md)s and itself a building block for a [bounded-context](bounded-context.md). One entity has to be an aggregate root. Aggregate has to have [global identity](identity.md).

The main property of an Aggregate is a [transactional-transparency](transactional-transparency.md) and it be considered to decide what [entity](entity.md)s are combined into one aggregate, so it's main reason is to keep entities consistent.

> [!IMPORTANT]
>
> - Aggregate models behavior, not an anemic data model
> - An Aggregate must always be in a consistent state. Protect business invariants inside Aggregate boundaries.
> - It has to be as small as possible.
> - Reference other Aggregates only by id.
> - An only ==one== aggregate could be committed in one transaction.
> - Update other Aggregates using [eventual-consistency](eventual-consistency.md)


> ![INFO] See
> [DDD](ddd.md)
