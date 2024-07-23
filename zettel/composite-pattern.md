---
aliases: 
created: 2024.07.17 08:03
updated: 2024.07.18 06:27
tags: [note]
---

# Composite pattern

The Composite pattern is a structural design pattern that composes objects into [tree](tree.md) structures to represent part-whole hierarchies.

For example some UI interface could contain widgets which contain another widgets which in turn could have another, so you can form them into a [tree](tree.md) and give renderer a root of it.

Another example it could be used with the [chain-of-responsibility-pattern](chain-of-responsibility-pattern.md)

Downside is all those node has to have the same interface.

> [!INFO] See
> [Software Patterns](software-patterns.md)
