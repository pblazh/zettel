---
created: 2022.08.10_08:30:35
updated: 2023.09.20_10:51:36
---

#note #system-design #database

# Database sharding

Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards. A common workaround is to de-normalize the database so that queries can be performed in a single table.

Another downside is when sharded using hash. Adjacent records might go to different servers so continues read of such records become expensive. Think about [[Column database]] case

Another thing is how to get a shard of a [[Secondary index]].

> [!INFO] See
> [[System Design]]
> [[Database]]