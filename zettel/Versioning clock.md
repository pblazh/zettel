---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.17 07:37
tags: [note, system-design, system-design-bit]
---

# Versioning clock

Also known as **optimistic lock**

A technique used to detect insistency of data in distributed systems.

Each pease of data contains a version label which is a pair (Server, Version)

- Client get the value, update and write is back.
- Version is compared with the one existing on a server
	- If label on the server and update are equal the version number is incremented and new label attached to the data.
	- If version is different it means the client operates on the obsolete data and updating is rejected forcing the client refetch data and resolve a conflict by itself.

The real question is what to do if you have a [Replication](Replication.md) and client read from the out of date replica and write it to a leader.

> [!INFO] See
> [System Design](System%20Design.md)
