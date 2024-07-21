---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Data Anomalies

The situations which can occur during [database](database.md)s operations and which possibility depends on [Database Isolation Levels](Database%20Isolation%20Levels.md)

## Dirty read

A *Dirty read* occurs when one transaction can read value another unfinished transaction.

## Non-Repeatable read

A *Non-Repeatable read* occurs when value read by a transaction is being changed and a following read might return a different value.

## Phantom

A *Phantom* occurs when during `SELECT … WHERE P` the affected records changed after `WHERE` and before `SELECT`

## Lost Update

A *Lost Update* occurs when two simultaneous transactions want to update the save value. For example they want to update a counter. They both read the old value increment it and write it back, but in a result counter was incremented only once.

## Read Skew

A *Read Skew* occurs when when some items have integrity constraints and during read inconsistent state was read.

## Write Skew

A *Write Skew* occurs when when some items have integrity constraints and during write inconsistent state was read.

> [!INFO] See
> [System Design](System%20Design.md)
> [database](database.md)
