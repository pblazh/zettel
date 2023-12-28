---
created: 2022.08.05_02:11:20
updated: 2023.07.25_06:34:00
---

#note #system-design

# Quorum consensus

A technique to guaranties consistency on a distributed system.

Introduce a read and write quorum. Only after successful write on **N** replicas the write operation considered successful, etc.

#### Example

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
> [[System Design]]
