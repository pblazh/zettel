---
created: 2022.08.05
---
#note #CS #system-design 

# Versioning clock
Also known as **optimistic lock**

A technique used to detect insistency of data in distributed systems.
Each pease of data contains a version label which is a pair (Server, Version)

- Client get the value, update and write is back. 
- Version is compared with the one existing on a server 
	- If label on the server and update are equal the version number is incremented and new label attached to the data. 
	- If version is different it means the client operates on the obsolete data and updating is rejected forcing the client refetch data and resolve a conflict by itself.