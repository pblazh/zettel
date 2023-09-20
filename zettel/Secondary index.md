---
created: 2023.09.20_10:51:42
updated: 2023.09.20_10:56:52
---

#note #database

# Secondary index

[[Database sharding]]

## Local index

Index only contains addresses of records stored on that shard. Downside client has to repeat every request for data on every shard

## Global index

It contains data for all the shards, but then it has to be updated on every shard on write. Another approach is to have an only copy of it but then you need replication for reliability

> [!INFO] See
> [[Database]]