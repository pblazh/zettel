---
created: 2023.09.20_10:58:53
updated: 2023.09.20_11:19:57
---

#note

# Dynamic partitioning

A technic of adding / removing new nodes for [[Load balancer]] An advantage the number of node is proportional to the amount of data.

## Multi clustering

Divide data by clusters, and have much more clusters then replicas. So one replica host multiple clusters. When you need to introduce a new node and steal some clusters from other nodes.

![[Rebalancing.excalidraw]]

> [!INFO] See
> [[Consistent hashing]]

