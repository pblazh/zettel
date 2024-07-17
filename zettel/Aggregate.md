---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note]
---

# Aggregate

An aggregate consists from [[Entity]]s and [[Value object]]s and itself a building block for a [[Bounded context]]. One entity has to be an aggregate root.

The main property of an Aggregate is a [[Transactional transparency]] and it be considered to decide what [[Entity]]s are combined into one aggregate, so it's main reason is to keep entities consistent.

> [!IMPORTANT]
>
> - Aggregate models behavior, not an anemic data model
> - An Aggregate must always be in a consistent state. Protect business invariants inside Aggregate boundaries.
> - It has to be as small as possible.
> - Reference other Aggregates only by id.
> - An only ==one== aggregate could be committed in one transaction.
> - Update other Aggregates using [[Eventual consistency]]
