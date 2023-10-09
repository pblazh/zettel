---
created: 2023.09.20_12:15:39
updated: 2023.10.09_12:59:11
---

#note #database

# Snapshot isolation

The most popular way to achieve [[Multi-version concurrency control]]. When transaction is started create a snapshot and when somebody wants to read  affected return data from the snapshot until the transaction is successfully committed.

To distinguish different snapshot an incrementing transactions ID are used.

> [!INFO] See
> [[Database]]