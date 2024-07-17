---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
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

Rollback transaction has to be [[Idempotence|Idempotent]] as they potentially run multiple times.

The whole saga framework could be built in to manners with an [[Orchestration VS Choreography|Orchestrator]] or with a [[Orchestration VS Choreography|Choreography]].

An [[Orchestration VS Choreography|Orchestrator]] approach is easier to grasp, but harder to scale.

A [[Orchestration VS Choreography|Choreography]] with a [[Message broker]] makes it easier to implement [[Saga pattern#^long-runing|long running sagas]],

but it is hard do detect when saga stopped.

- Last operation succeeded or failed
- Some service haven't published any event
- Nobody consumed a published event

> [!INFO]
> 1. Theoretically saga could run for ages as it is rather a concept and at any time you can have any parts of it stored in a [[Database]] ^long-runing

> [!INFO] See
> [[Pub-Sub]]
> [[Messaging]]
> [[System Design]]
> [[Software patterns]]
