---
created: 2023.09.20_01:27:21
updated: 2023.09.20_01:35:07
---

#note #database

# Predicate lock

When goal is to achieve [[Repeatable read isolation]] the issues is selects which returns multiple items. Instead of an *object* you have to lock a *search conditions* to lock even objects which might appear in future.

```SQL
select * from books WHERE author = "John Dow";
```

> [!INFO] See
> [[SQL Explicit lock]]
> [[Database]]
> [[System Design]]