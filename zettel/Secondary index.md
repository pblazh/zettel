---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, database]
---

# Secondary index

[Database sharding](Database%20sharding.md)

## Local index

Index only contains addresses of records stored on that shard. Downside client has to repeat every request for data on every shard

## Global index

It contains data for all the shards, but then it has to be updated on every shard on write. Another approach is to have an only copy of it but then you need replication for reliability

> [!INFO] See
> [Database](Database.md)
