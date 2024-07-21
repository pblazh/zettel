---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Replication

is a way to achieve [Redundancy](Redundancy.md)

To create a replica you:

1. take a snapshot
2. apply snapshot to a replica
3. apply operations happened after the snapshot was taken

## Approach

- [Leader based replication](Leader%20based%20replication.md)
- [Multileader replication](Multileader%20replication.md)
- [Leader Follower replication](Leader%20Follower%20replication.md)
- [chain-replication-for-supporting-high-throughput-and-availability](chain-replication-for-supporting-high-throughput-and-availability.md)

### [Consistency](Consistency)

- [Eventual consistency](Eventual%20consistency.md)
- [Read after write consistency](Read%20after%20write%20consistency.md)
- [causal-consistency](causal-consistency.md)

## Statement based

All [SQL](SQL.md) statement sent to replicas

### Disadvantages

- If there is **NOW()** in [SQL](SQL.md) data might be skewed. [Data Anomalies](Data%20Anomalies.md)
- hard to guarantee [Idempotence](Idempotence.md) and deal with *autoincrements*

## Write ahead log based

Send [Write ahead log](Write%20ahead%20log.md) to replicas. [SStable](LSM.md)

### Disadvantages

- too low level and might break if [database](database.md) versions are inconsistent.

## Logical log based

Write a log in form dedicated to replication and send it to replicas

## Logical log based

Add triggers on [database](database.md) to send data to replicas immediately

### Disadvantages

- hard to use for [async-replication](async-replication.md)

> [!INFO] See
> [Leader based replication](Leader%20based%20replication.md)
> [chain-replication-for-supporting-high-throughput-and-availability](chain-replication-for-supporting-high-throughput-and-availability.md)
> [Snowflake architecture](Snowflake%20architecture.md)
> [database](database.md)
> [System Design](System%20Design.md)
