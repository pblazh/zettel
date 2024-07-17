---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, database]
---

# Replication

is a way to achieve [[Redundancy]]

To create a replica you:

1. take a snapshot
2. apply snapshot to a replica
3. apply operations happened after the snapshot was taken

## Approach

- [[Leader based replication]]
- [[Multileader replication]]
- [[Leader Follower replication]]
- [[Chain Replication for Supporting High Throughput and Availability]]

### [[Consistency]]

- [[Eventual consistency]]
- [[Read after write consistency]]
- [[Causal consistency]]

## Statement based

All [[SQL]] statement sent to replicas

### Disadvantages

- If there is **NOW()** in [[SQL]] data might be skewed. [[Data Anomalies]]
- hard to guarantee [[Idempotence]] and deal with *autoincrements*

## Write ahead log based

Send [[Write ahead log]] to replicas. [[LSM|SStable]]

### Disadvantages

- too low level and might break if [[Database]] versions are inconsistent.

## Logical log based

Write a log in form dedicated to replication and send it to replicas

## Logical log based

Add triggers on [[Database]] to send data to replicas immediately

### Disadvantages

- hard to use for [[Async replication]]

> [!INFO] See
> [[Leader based replication]]
> [[Chain Replication for Supporting High Throughput and Availability]]
> [[Snowflake architecture]]
> [[Database]]
> [[System Design]]
