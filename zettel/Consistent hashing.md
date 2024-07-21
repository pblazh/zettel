---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Consistent hashing

Consistent hashing in an [algorithm](algorithm.md) such as if you have to rehash the minimum number of entries has to be replaced into another bucket

## Main idea

If we have hashed value from 0 to 255 it made into a ring where after 255 is 0 again. Each bucket is placed on that circle. To find a value **b** we go clockwise until meet next bucket, **C** in this case

```mermaid
flowchart LR
	a((a))
	b((b))
	c((c))
    A--> a
    a-->B  
    B-->b  
    b-->C  
    C-->c  
    c-->A  
```

## Advantage

If not C disappears we need only remap entries found anticlockwise from B to C

## Problems

After remapping bucket A holds twice more entries than B

## Solution

Put each bucket multiple times onto hast ring. So entries **A1, A2, A3** means the same bucket **A**

```mermaid
flowchart LR  
    A1-->B1
    B1-->C1
    C1-->A2
    A2-->B2
    B2-->C2
    C2-->A1
```

> Bucket with a bigger capacity could have more nodes put in the hash ring


>[!INFO] Another way is [Rendezvous hashing](Rendezvous%20hashing.md)
