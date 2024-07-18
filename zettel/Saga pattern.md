---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.18 07:01
tags: [note, system-design, pattern]
---

# Saga pattern

A software pattern to implement distributed transactions.

The idea that you split a monolithic transaction into smaller distributed ones. You run those smaller ones one by one, and if one of them failed you run a compensation transaction on previous ones.

```mermaid
sequenceDiagram
actor Runner
participant Order
participant Payment
participant Deliver

Runner ->> Order: Order
Order ->> Runner: Confirmed

Runner ->> Payment: Pay
Payment ->> Runner: Confirmed

Runner ->> Deliver: Deliver
Deliver --X Runner: Failure

Runner ->> Payment: Cancel
Payment --X Runner: Failure

Runner ->> Payment: Cancel
Payment ->> Runner: Confirmed

Runner ->> Order: Cancel
Order ->> Runner: Confirmed
```

Rollback transaction has to be [Idempotent](Idempotence.md) as they potentially run multiple times.

The whole saga framework could be built in to manners with an [Orchestrator](Orchestration%20VS%20Choreography.md) or with a [Choreography](Orchestration%20VS%20Choreography.md).

An [Orchestrator](Orchestration%20VS%20Choreography.md) approach is easier to grasp, but harder to scale.

A [Choreography](Orchestration%20VS%20Choreography.md) with a [Message broker](Message%20broker.md) makes it easier to implement [long running sagas](Saga%20pattern#^long-runing),

but it is hard do detect when saga stopped.

- Last operation succeeded or failed
- Some service haven't published any event
- Nobody consumed a published event

> [!INFO]
> 1. Theoretically saga could run for ages as it is rather a concept and at any time you can have any parts of it stored in a [Database](Database.md) ^long-runing

> [!INFO] See
> [pub-sub](pub-sub.md)
> [Messaging](Messaging.md)
> [System Design](System%20Design.md)
> [Software Patterns](software-patterns.md)
