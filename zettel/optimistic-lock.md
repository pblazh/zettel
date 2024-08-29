---
created: 2024.08.29 08:22
updated: 2024.08.29 08:32
aliases:
  - Optimistic lock
tags:
  - note
  - CS
  - algorithm
---

# Optimistic lock

A technique used to detect insistency of data in distributed systems.

- Client get the value, update and write is back by sending old value and new value
- Received old value is compared with the one existing on a server
	- If values are equal the change is accepted
	- Otherwise rejected
- If changes were rejected client get value again reapply own logic and repeat

Another option is instead of comparing a value comparing a version. In such case each pease of data on top of it's value contains a version number. Whenever receiving service receive an update it compares if changes were made over the most recent value

The real question is what to do if you have a [replication](replication.md) and client read from the out of date replica and write it to a leader.

> [!INFO] See
> [System design](system-design.md)
> [Programming](programming.md)
