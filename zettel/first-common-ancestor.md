---
aliases: 
created: 2023.08.25 08:54
progress: DONE
updated: 2024.07.22 12:29
tags: [coding-task]
---

# First common ancestor

Find a common ancestor of two nodes in a [Tree > Binary search tree](tree.md#Binary%20search%20tree).

## Solution

Going to to bottom, turning left or right until the node where have to turn in opposite directions. There has to be and additional check if nodes could not belong to the same [tree](tree.md).

```python
from collections import namedtuple

Node = namedtuple("Node", "value, left, right")

#       BST
#        8
#      /   \
#     4     10
#    / \    / \
#   2   6  9  12
#  / \
# 0   3

zero =  Node(0, None, None)
three =  Node(3, None, None)
two =  Node(2, zero, three)
six =  Node(6, None, None)
nine =  Node(9, None, None)
twelve =  Node(12, None, None)

BST = Node(8,
                Node(4,
                    two,
                    six),
                Node(10,
                    nine,
                    twelve))

def first_common_ancestor(tree, a, b):
    if a == b: return a

    while tree:
        if a.value < tree.value and b.value < tree.value:
            tree = tree.left
        elif a.value > tree.value and b.value > tree.value:
            tree = tree.right
        else:
            return tree
    return None

assert first_common_ancestor(BST, zero, six).value == 4
assert first_common_ancestor(BST, zero, twelve).value == 8
print('Done\n')
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 4.8
