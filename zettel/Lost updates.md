---
aliases: 
created: 2024.01.08 09:23
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Lost updates

```mermaid
sequenceDiagram

actor Alice
participant Account
actor Bob

Alice-->>Account: How much?
Account->>Alice: $500

Bob-->>Account: How much?
Account->>Bob: $500

Alice->>Account: $500 + $100
Note over Account : Total is $600!
Bob->>Account: $500 + $50
Note over Account : Total is $550!
```

To prevent this:

- an atomic operation has to be used

```SQL
update account set val=val+50 where key=6;
```

- [SQL Explicit lock](SQL%20Explicit%20lock.md)
- `compare and set` operation

```SQL
update account set val=550 where key=6 AND value = 500;
-- Then check if value was successfully written
SELECT value FROM account WHERE key=6 AND value = 550;
```

- [Versioning clock](Versioning%20clock.md)



> [!INFO] See
> [database](database.md)
