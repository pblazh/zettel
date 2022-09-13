---
created: 2022.09.01
---
#note

# Agregate

An agregate consists from [[Entity]]s and [[Value object]]s and itself a building block for a [[Bounded context]]. One entity has to be  an agregate root.

The main property of an Agregate is a [[Transactional transparency]] and it be considered to decide what [[Entity]]s are combined into one agregate.

> [!IMPORTANT]
> - Agregate models behaviour, not an anemic data model
> - An Agregate must always be in a consistent state. Protect business invariants inside Agregate boundaries.
> - It has to be as small as possible.
> - Reference other Agregates only by id.
> - An only ==one== agregate could be commited in one transaction.
> - Update other Agregates using [[Eventual consistency]]