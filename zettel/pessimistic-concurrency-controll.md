---
aliases: 
created: 2023.11.23 07:45
updated: 2024.07.22 10:26
tags: [note, system-design, CS]
---

# Pessimistic Concurrency Controll

The way to handle concurrent access to data. Achieved by using lock. Before updating data you obtain lock, then update, then release lock.

```SQL
BEGIN;
SELECT * FROM users WHERE user_id = 1 FOR UPDATE;
UPDATE users SET user_name ='Chameera' WHERE user_id =1;
COMMIT;
```
> [!INFO] See
> [multi-version-concurrency-control](multi-version-concurrency-control.md)
> [optimistic-concurrency-control](optimistic-concurrency-control.md)
