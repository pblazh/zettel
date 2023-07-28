---
created: 2022.08.10_08:30:35
updated: 2023.07.25_06:30:15
---

#note #system-design #database

# [[Database]] sharding

Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards. A common workaround is to de-normalize the database so that queries can be performed in a single table.

> [!INFO] See
> [[System Design]]
> [[Database]]