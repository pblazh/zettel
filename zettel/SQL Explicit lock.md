---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, SQL, database]
---

# SQL Explicit lock

```SQL
BEGIN TRANSACTION;

-- Explicitly lock all the reads
SELECT * FROM account WHERE id=6 
FOR UPDATE; -- !!! 

-- do some logic

-- Update
UPDATE account SET value=666  WHERE id = 7;
-- Releas lock
COMMIT;
```

Downside it could easily lead to a [Dead lock](Dead%20lock)

> [!INFO] See
> [database](database.md)
> [Lost updates](Lost%20updates.md)
> [Repeatable read isolation](Repeatable%20read%20isolation.md)
