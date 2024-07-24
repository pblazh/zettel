---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.22 12:28
tags: [note]
---

# Dynamic partitioning

A technic of adding / removing new nodes for [load-balancer](load-balancer.md) An advantage the number of node is proportional to the amount of data.

## Multi clustering

Divide data by clusters, and have much more clusters then replicas. So one replica host multiple clusters. When you need to introduce a new node and steal some clusters from other nodes.

![](../excalidraw/rebalancing.excalidraw.md)

> [!INFO] See
> [consistent-hashing](consistent-hashing.md)
