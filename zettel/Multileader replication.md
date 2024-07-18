---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Multileader replication

There are different approaches of more then one leader replication to achieve high throughput over regions. But it makes much more difficult to resolve conflicts. So it is good for availability but bad for consistency. See [CAP theorem](CAP%20theorem.md)

## Leaderless read repair

- Client sends writes to multiple leaders
- Read performed from multiple replicas and then used data with most recent timestamp. Then write it back on out of date leaders

Time stamp doesn't really work because of [Concurrent write](Concurrent%20write.md) issues. [Versioning clock](Versioning%20clock.md) should be used instead

## Leaderless background repair

There is a background process which [eventually](Eventual%20consistency.md) repairs data skew

## R/W quorum

- Read -> any odd N
- Write -> (N + 1) / 2

> [!INFO] See
> [Replication](Replication.md)
> [Sloppy quorum](Sloppy%20quorum.md)
