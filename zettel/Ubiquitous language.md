---
aliases: 
created: 2023.11.12 09:16
updated: 2024.07.17 07:37
tags: [note, system-design, DDD, management]
---

# Ubiquitous language

In [DDD](DDD.md) one of the key properties of a [Bounded context](Bounded%20context.md). This language is applicable to one context only. Meaning of a term of the language of specific context is not necessarily overlaps with the meanings from the another domain.

Ubiquitous language is built in a communication between developers and `domain experts`.

- It has to be a real communication, not hardcoded documents
- Business has a priority in establishing domains and it's language
- It has to be a common ground where everybody fill comfortable.

## DOs

Language has to be `strict`, `exact`, `tight` and spoken by **`every member`** of the team.

## DON'Ts

Do not encode context by prefixing terms. They should be `name`, `address` not `userName` and `userAddress` that prevents those terms from leaking out from the domain. See [Leaking abstraction](Leaking%20abstraction)

> [!INFO] See
> [Management](Management.md)
