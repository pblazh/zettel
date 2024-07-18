---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, programming, data-structure]
---

# Vector Vs Linked list [Data structure](Data%20structure.md)

In practice Vector is always faster than a linked list, even [Big O](Big%20O.md) analysis say differently. It is because a vector is placed in a continues memory which is cached by a processor where in a linked list pointers to a different addresses in a heap cause a lot of cache misses.

(C) Bjarne Stroustrup

> [!INFO] See
> [Programming](Programming.md)
