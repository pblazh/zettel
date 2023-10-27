---
created: 2022.08.05_10:09:43
updated: 2023.07.29_08:07:27
---

#note #programming #data-structure #algorithm

- # Hash tree [[Data structure]]
  
  > Another name is [[Merkle tree]]
  
  Hash tree is a tree where each node contains a hash of its content if it is a leaf or a hash of a sum of hashes of its children
 ```mermaid
classDiagram  
  class A{
    h : hash(B.h + C.h)
  }
  class B{
    h : hash(D.h + E.h)
  }
  class C{
    h : hash(F.h + G.h)
  }
  class D{
    h : hash('D')
  }
  class E{
    h : hash('E')
  }
  class F{
    h : hash('F')
  }
  class G{
    h : hash('G')
  }
  
  
  A --> B
  A --> C
  B --> D
  B --> E
  C --> F
  C --> G
  ```
	  
	  The purpose of the data structure is to minimise copied data to update date from the source tree.
	  
	  To update content start comparing hashes from the root until the hashes for the source and the destination tree nodes are equal or a leaf is reached.
	  
	  It leaf is reached copy value from the source tree and update all the hashes up to the root of the destination tree
- ### Reference
  
  [Hash tree](https://en.wikipedia.org/wiki/Merkle_tree)
  
  > [!INFO] See
  > [[Tree]]s