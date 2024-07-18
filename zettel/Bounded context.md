---
aliases: 
created: 2023.11.12 09:15
updated: 2024.07.17 07:37
tags: [note, system-design, DDD]
---

# Bounded context

Bounded context is a semantic contextual boundary in [DDD](DDD.md).

It means every component inside a context has a meaning specific to this context and do thing specific to this context.

One of the key properties of a bounding context is an [Ubiquitous language](Ubiquitous%20language.md)

Separate [Bounded context](Bounded%20context.md)s are connected using [Context mapper](Context%20mapper.md)s

A [Bounded context](Bounded%20context.md) might have an [Open host service](Open%20host%20service.md) to give access to the context by using some API.

> [!IMPORTANT]
> - Always have a proper `domain expert` in a team.
> - DDD is used when business model is complex. Never make it more complex when it should be by bringing technical complexity in.
> - With one bounded context should work only one team


> [!INFO] See
> [System Design](System%20Design.md)
