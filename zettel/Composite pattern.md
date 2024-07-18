---
aliases: 
created: 2024.07.17 08:03
updated: 2024.07.17 07:37
tags: [note]
---

# Composite pattern

The Composite pattern is a structural design pattern that composes objects into [Tree](Tree.md) structures to represent part-whole hierarchies.

For example some UI interface could contain widgets which contain another widgets which in turn could have another, so you can form them into a [Tree](Tree.md) and give renderer a root of it.

Another example it could be used with the [Chain of Responsibility pattern](Chain%20of%20Responsibility%20pattern)

Downside is all those node has to have the same interface.

> [!INFO] See
> [software-patterns](software-patterns.md)
