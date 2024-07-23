---
aliases: 
created: 2023.11.12 09:10
updated: 2024.07.21 09:30
tags: [note, programming, database, data-structure]
---

# B-Tree

# Balanced tree

A structure used to store database data on a disk.

The structure is a [tree](tree.md) where each node is a segment of a same size and the same number of chunk. Chunks are sorted. Every chunk could be a link to a subtree.

![](B-[Tree](Tree.md).excalidraw)

When reading it is a [Tree > Binary search tree](tree.md#Binary%20search%20tree)

When writing if there is a space just wright it down otherwise split the node in two.

> [!INFO] See
[programming](programming.md)
