---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note]
---

# Context mapper

It's a way to connect different [Bounded context](Bounded%20context.md)s

## Partnership

When two contexts coexist as one deliverable, but not really depends on each other. That kind of mapper should exist only as long as it improve development speed and should not under any circumstances reflected in code.

## Customer-supplier

When one context is consuming data or behaviour of the another context. In such scenario consider using an [Context mapper > Anticorruption layer](Context%20mapper#Anticorruption%20layer) to not depend on the [Ubiquitous language](Ubiquitous%20language.md) of a provider

## Shared kernel

A scenario when two independent [Bounded context](Bounded%20context.md)s share some part of an [Ubiquitous language](Ubiquitous%20language.md) or [Aggregate](Aggregate.md)s. It's a sign of a danger evolving into a [Big Ball of Mud](Big%20Ball%20of%20Mud.md)

## Conformist

A situation when one [Bounded context](Bounded%20context.md) is consuming a [Ubiquitous language](Ubiquitous%20language.md) or [Aggregate](Aggregate.md)s from anoher context as is. A Consumer is under high risk to be affected by changes in the Supplier context. Consider using an [Context mapper > Anticorruption layer](Context%20mapper#Anticorruption%20layer)

## Anticorruption layer

A [Context mapper](Context%20mapper.md) which translates an [Ubiquitous language](Ubiquitous%20language.md) of a Supplier context into a language of Consumer. It could use [Event enriching](Event%20enriching.md) or recreate events as well.
