---
aliases: 
created: 2023.11.23 07:45
updated: 2024.07.17 07:37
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
> [Multi-version concurrency control](Multi-version%20concurrency%20control.md)
> [Optimistic Concurrency Control](Optimistic%20Concurrency%20Control.md)
