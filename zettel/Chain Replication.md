---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Chain Replication

The [[Replication]] system using a [[Snowflake architecture]] but where each ray contains multiple servers forming a chain and on write data replication goes from head to tail. Where read is allowed from any server of a chain.

The main difficulty is how to bypassed an eventual failure of some server in a middle of a chain. Follow it server should be able to communicate with a parent server of the failed.

> [!INFO] See
> [[Chain Replication for Supporting High Throughput and Availability]]
> [[System Design]]
