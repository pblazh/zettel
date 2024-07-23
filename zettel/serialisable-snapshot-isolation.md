---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.23 11:32
tags: [note]
---

# Serialisable Snapshot Isolation

Aka **SSI**

An algorithm for [serialisability](serialisability.md) using the [snapshot-isolation](snapshot-isolation.md).

The idea is instead of locking try to update data concurrently and then compare snapshots to detect if any [write skew](data-anomalies.md#Write%20Skew) happened. If so -> abort.

> [!INFO] See
