---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, CS]
---

# Orchestration VS Choreography

Patterns of a software architecture

## Orchestration

There is one entity to rule other services. It is responsible for calling other services in a correct order, perform a rollback in case of failure, etc.

## Choreography

 There is an event broker and all the entities react on dedicated messages and broadcast success and failure messages themselves. Each service is responsible for rollback itself as a reaction on a certain message.

> [!INFO] See
> [Domain events](Domain%20events.md)
> [Reactive Design Patterns](Reactive%20Design%20Patterns.md)
> [System Design](System%20Design.md)
