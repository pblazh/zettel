---
created: 2022.08.10
---
#note #CS #system-design 

# Database sharding

Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards. A common workaround is to de-normalize the database so that queries can be performed in a single table. 
