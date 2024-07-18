---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, system-design, programming, data-structure]
---

# Quadtree

A [Data structure](Data%20structure.md) often used to store and search for a spacial locations.

It is similar to a [Tree > Binary search tree](Tree#Binary%20search%20tree) but each node instead of 2 or 0 nodes have 4 or 0.

The idea behind it that the root node is some rectangular area, then if that area has more points of interest than `N` you split it into 4 subareas (nodes) and so on.

It's heavily used in [Spatial database](Spatial%20database.md)s to guarantee that all the data is stored in a fixed size blocks and close locations are stored together which is good for performance.

## Spacial representation

| -  | -  | - |  - |
| -  | -  | - |  - |
| 0  |    | 1a| 1b |
|    |    | 1c| 1d |
| 2a | 2b | 3 |    |
| 2c | 2d |   |    |

## Tree representation

```mermaid
flowchart TD
r --> 0
r --> 1
r --> 2
r --> 3
1 --> 1a
1 --> 1b
1 --> 1c
1 --> 1d
2 --> 2a
2 --> 2b
2 --> 2c
2 --> 2d
```
