---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, CS, database]
---

# [database](database.md) Isolation Levels

Level of isolation in databases means when lock on a record is released.

Databases let select different levels of isolation by

```SQL
SET TRANSACTION ISOLATION LEVEL <level>;
```

Where *level* is on:

## Read Uncommitted

The lowest level. You can read uncommitted aka dirty records.

## Read Committed

Only allow to read committed or own uncommitted records. [Data Anomalies > P1 Dirty read](Data%20Anomalies#P1%20Dirty%20read)

See [Read committed isolation](Read%20committed%20isolation.md)

## Repeatable Read

Guaranties the once read data won't change during transaction. However new rows can be inserted [Data Anomalies > Non-Repeatable read](Data%20Anomalies#Non-Repeatable%20read)

See [Repeatable read isolation](Repeatable%20read%20isolation.md)

## Serialisable

Guaranties the second select will see exactly same data as a first one. Nothing can be inserted, deleted or updated so it blocks all concurrent operations. [Data Anomalies > Non-Repeatable read](Data%20Anomalies#Non-Repeatable%20read)

See [Serialisability](Serialisability.md)

## Snapshot

The same as [Database Isolation Levels > Serialisable](Database%20Isolation%20Levels#Serialisable) but instead of locking create a copy of a DB for each transaction.

> [!INFO] See
> [database](database.md)
