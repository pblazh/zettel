---
created: 2022.08.03
tags: note CS system-design 
---

# Design a key-value store

### Data partition 
### Data replication 
### Consistency 
Introduce a read and write quorum. Only after successful write on **N** replicas the write operation considered successful, etc.
#### Example
	Where: 
	- Rq is a read quorum
	- Wq is a write quorum
	- N is a number of replica nodes
	
Configuration | suitable for	
--------------|---
Rq=1, Wq>=1   | system is optimised for a fast read
Rq>=1, Wq=1   | system is optimised for a fast write
Rq>1, Wq>1    | system is optimised for consistency
Rq+Wq > N     | system has a strong consistency
### Inconsistency resolution 
#### Versioning
Each pease of date contains a version which is a pair (Server, Version) if client get the value, update and write is back, version is compared with the one existing on a server if it is the same value is update and version is incremented. If version is different it means the client operates on the obsolete data and updating is rejected forcing the client refetch data and resolve a conflict by itself.
### Handling failures 
### System architecture diagram 
### Write path 
### Read path 
