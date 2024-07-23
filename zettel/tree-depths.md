---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.23 11:20
tags: [coding-task, linked-list]
---

# Tree depths

Create a linked list of linked lists of nodes of a [tree](tree.md), so each linked list represents one depth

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

## Solution

```python

from collections import namedtuple
from queue import Queue

TNode = namedtuple("TNode", "value, left, right")
LNode = namedtuple("LNode", "value, next")
DNode = namedtuple("DNode", "depth, node")

#       BST
#        8   
#      /   \
#     4     10
#    / \    / \
#   2   6  9  12
#  / \
# 0   3

#      Expected
# [
#    8 -> None,
#    4 -> 10 -> None,
#    2 -> 6 -> 9 -> 12 -> None,
#    0 -> 3 -> None,
# ]

tree = TNode(8, 
                TNode(4, 
                    TNode(2, 
                        TNode(0, None, None),
                        TNode(3, None, None)), 
                    TNode(6, None, None)), 
                TNode(10, 
                    TNode(9, None, None), 
                    TNode(12, None, None)))

def build_depths(tree):
    depths = []
    queue = Queue()
    queue.put(DNode(0, tree))

    while not queue.empty():
        current = queue.get()
        depth = current.depth
        node = current.node

        # ensure depth array has enough space
        if len(depths) < depth+1:
            depths.extend([None] * (depth - len(depths) + 1))

        if depths[depth]:
            depths[depth] = LNode(node.value, depths[depth])
        else:
            depths[depth] = LNode(node.value, None)

        # append children to a queue
        if current.node.left:
            queue.put(DNode(depth+1, node.left))

        if current.node.right:
            queue.put(DNode(depth+1, node.right))

                

    return depths

depths = build_depths(tree)
out_str = '\n'.join([str(d) for d in depths])

expected_str = '''LNode(value=8, next=None)
LNode(value=10, next=LNode(value=4, next=None))
LNode(value=12, next=LNode(value=9, next=LNode(value=6, next=LNode(value=2, next=None))))
LNode(value=3, next=LNode(value=0, next=None))'''

assert out_str == expected_str
print('Done\n')
```

>  [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 4.3
