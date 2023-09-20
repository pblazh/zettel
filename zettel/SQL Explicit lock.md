---
created: 2023.09.20_12:29:16
updated: 2023.09.20_12:34:14
---

#note #SQL #database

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

Downside it could easily lead to a [[Dead lock]]

> [!INFO] See
> [[Database]]
> [[Lost updates]]
> [[Repeatable read isolation]]