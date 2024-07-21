---
aliases: 
created: 2023.10.19 06:08
updated: 2024.07.17 07:37
tags: [note, database]
---

# Snapshot isolation

The most popular way to achieve [Multi-version concurrency control](Multi-version%20concurrency%20control.md). When transaction is started create a snapshot and when somebody wants to read affected return data from the snapshot until the transaction is successfully committed.

To distinguish different snapshot an incrementing transactions ID are used.

> [!INFO] See
> [database](database.md)
