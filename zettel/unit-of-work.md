---
aliases: 
created: 2024.06.11 06:05
updated: 2024.07.23 11:19
tags: [note, programming, pattern]
---

# Unit of work

A Class which implement a piece of work to be done. The purpose could be to batch operations, optimise network usage, rollback in case of an error etc.

Often used in combination with a database. So you could create some business entity and then call a commit method. At that point multiple tables are updated using a transaction mechanism and rolled back in case of error.

> [!INFO] See
> [programming](programming.md)
