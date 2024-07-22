---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:24
tags: [note]
---

# Context mapper

It's a way to connect different [bounded-context](bounded-context.md)s

## Partnership

When two contexts coexist as one deliverable, but not really depends on each other. That kind of mapper should exist only as long as it improve development speed and should not under any circumstances reflected in code.

## Customer-supplier

When one context is consuming data or behaviour of the another context. In such scenario consider using an [Context mapper > Anticorruption layer](context-mapper.md#Anticorruption%20layer) to not depend on the [Ubiquitous language](Ubiquitous%20language.md) of a provider

## Shared kernel

A scenario when two independent [bounded-context](bounded-context.md)s share some part of an [Ubiquitous language](Ubiquitous%20language.md) or [aggregate](aggregate.md)s. It's a sign of a danger evolving into a [big-ball-of-mud](big-ball-of-mud.md)

## Conformist

A situation when one [bounded-context](bounded-context.md) is consuming a [Ubiquitous language](Ubiquitous%20language.md) or [aggregate](aggregate.md)s from anoher context as is. A Consumer is under high risk to be affected by changes in the Supplier context. Consider using an [Context mapper > Anticorruption layer](context-mapper.md#Anticorruption%20layer)

## Anticorruption layer

A [context-mapper](context-mapper.md) which translates an [Ubiquitous language](Ubiquitous%20language.md) of a Supplier context into a language of Consumer. It could use [event-enriching](event-enriching.md) or recreate events as well.
