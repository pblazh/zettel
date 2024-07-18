---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, database]
---

# Repeatable read isolation

```mermaid
sequenceDiagram

actor Alice
participant Account_1 as $500
participant Account_2 as $500
actor Bob

Alice-->>Account_1: How much?
Account_1->>Alice: $500
Alice-->>Account_2: How much?
Account_2->>Alice: $500

Bob-->>Account_2: How much?
Account_2->>Bob: $500

Alice->>Account_1: -$100
Alice->>Account_2: +$100

Bob->>Account_1: How much?
Account_1->>Bob: $400

Note right of Bob : Total is $900!
Note left of Alice : Total is $1000!

```

Could be solved by [Snapshot isolation](Snapshot%20isolation.md) but lead to [Lost updates](Lost%20updates.md)

> [!INFO] See
> [Database Isolation Levels](Database%20Isolation%20Levels.md)
> [Database](Database.md)
