---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Database sharding

Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards. A common workaround is to de-normalize the database so that queries can be performed in a single table.

Another downside is when sharded using hash. Adjacent records might go to different servers so continues read of such records become expensive. Think about [Column database](Column%20database.md) case

Another thing is how to get a shard of a [Secondary index](Secondary%20index.md).

> [!INFO] See
> [System Design](System%20Design.md)
> [database](database.md)
