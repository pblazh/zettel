---
created: 2023.09.20_01:36:02
updated: 2023.09.20_01:49:53
---

#note

# Serialisable Snapshot Isolation

Aka **SSI**

An algorithm for [[Serialisability]] using the [[Snapshot isolation]].

The idea is instead of locking try to update data concurrently and then compare snapshots to detect if any [[Data Anomalies#Write Skew|write skew]] happened. If so -> abort.

> [!INFO] See