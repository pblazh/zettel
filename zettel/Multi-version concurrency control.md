---
created: 2023.10.09_12:55:09
updated: 2023.10.09_12:57:47
---

#note

# Multi-version concurrency control

A concurrency control method used in databases to handle access of multiply clients to update and read data.

The idea is to have multiple versions of the same data and give different clients to different versions depending on [[Database Isolation Levels]]

Them most common approach is a [[Snapshot isolation]]

> [!INFO] See