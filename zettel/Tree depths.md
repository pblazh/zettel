---
created: 2022.08.25
progress: TODO
---
#coding-task 

# Tree depths
Create a linked list of linked lists of nodes of a tree, so each linked list represents one depth

```mermaid
flowchart TB
A --> B
B --> D
B --> E
A --> C
C --> F
C --> G
```
```mermaid
flowchart TB
    0 --> 1
    1 --> 2
    
    subgraph Depth = 0
        direction LR
        0 --> A
    end
    
    subgraph Depth = 1
        direction LR
        1 --> B --> C
    end
    
    subgraph Depth = 2
        direction LR
        2 --> D --> E --> F --> G
    end
```

#### Solution:
Solution description
```Python

assert True
print('\n')
```

>  [[Cracking the coding interview]] 4.3