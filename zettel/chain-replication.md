---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.21 09:34
tags: [note, system-design, database]
---

# Chain Replication

The [replication](replication.md) system using a [Snowflake architecture](Snowflake%20architecture.md) but where each ray contains multiple servers forming a chain and on write data replication goes from head to tail. Where read is allowed from any server of a chain.

The main difficulty is how to bypassed an eventual failure of some server in a middle of a chain. Follow it server should be able to communicate with a parent server of the failed.

> [!INFO] See
> [chain-replication-for-supporting-high-throughput-and-availability](chain-replication-for-supporting-high-throughput-and-availability.md)
> [System Design](System%20Design.md)
