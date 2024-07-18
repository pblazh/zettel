---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# Quorum consensus

A technique to guaranties consistency on a distributed system.

Introduce a read and write quorum. Only after successful write on **N** replicas the write operation considered successful, etc.

## Example

	Where: 
	- Rq is a read quorum
	- Wq is a write quorum
	- N is a number of replica nodes

| Configuration | suitable for                          |
|---------------|---------------------------------------|
| Rq=1, Wq>=1   | system is optimised for a fast read   |
| Rq>=1, Wq=1   | system is optimised for a fast write  |
| Rq>1, Wq>1    | system is optimised for consistency   |
| Rq+Wq > N     | system has a strong consistency       |

> [!INFO] See
> [System Design](System%20Design.md)
