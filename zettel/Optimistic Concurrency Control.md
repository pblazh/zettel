---
created: 2023.11.23 07:40
updated: 2024.07.17 06:53
aliases: []
tags: [note, system-design, CS]
---

# Optimistic Concurrency Control

A way to handle concurrency but updating data and then during the writing detect if it could be updated, if now roll-back and try again. To achieve that you have to know which version of data is allowed to modify. So you have to introduce [[Versioning clock]]

```SQL
SELECT * from users WHERE user_id = 1;
UPDATE users SET user_name = 'Chameera', version = version + 1 
WHERE user_id = 1 AND vrsion = 1;
```

It's different from the [[Pessimistic Concurrency Control]] in a way that there you have to

> [!INFO] See
> [[Multi-version concurrency control]]
> [[Pessimistic Concurrency Controll]]
