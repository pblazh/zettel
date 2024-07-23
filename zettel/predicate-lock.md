---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.22 10:28
tags: [note, database]
---

# Predicate lock

When goal is to achieve [repeatable-read-isolation](repeatable-read-isolation.md) the issues is selects which returns multiple items. Instead of an *object* you have to lock a *search conditions* to lock even objects which might appear in future.

```SQL
select * from books WHERE author = "John Dow";
```

> [!INFO] See
> [sql-explicit-lock](sql-explicit-lock.md)
> [database](database.md)
> [system-design](system-design.md)
