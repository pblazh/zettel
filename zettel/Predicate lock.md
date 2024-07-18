---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, database]
---

# Predicate lock

When goal is to achieve [Repeatable read isolation](Repeatable%20read%20isolation.md) the issues is selects which returns multiple items. Instead of an *object* you have to lock a *search conditions* to lock even objects which might appear in future.

```SQL
select * from books WHERE author = "John Dow";
```

> [!INFO] See
> [SQL Explicit lock](SQL%20Explicit%20lock.md)
> [Database](Database.md)
> [System Design](System%20Design.md)
