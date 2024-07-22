---
aliases: 
created: 2023.10.19 06:08
updated: 2024.07.22 12:49
tags: [note]
---

# Multi-version concurrency control

A concurrency control method used in databases to handle access of multiply clients to update and read data.

The idea is to have multiple versions of the same data and give different clients to different versions depending on [database-isolation-levels](database-isolation-levels.md)

Them most common approach is a [Snapshot isolation](Snapshot%20isolation.md)

> [!INFO] See
