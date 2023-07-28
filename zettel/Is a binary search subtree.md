---
created: 2022.08.25_04:08:06
progress: DONE
updated: 2023.07.25_06:32:11
---

#coding-task

# Is a binary search subtree

Given two [[Tree#Binary search tree]]s where the first one is very big. Determine if the second one is a subtree of the first.

#### Solution:

```python
import sys
from collections import namedtuple

Node = namedtuple("Node", "value, left right")

#       BST
#        8
#      /   \
#     4     10
#    / \    / \
#   2   6  9  12
#  / \
# 0   3

sub =  Node(10,
            Node(9, None, None),
            Node(12, None, None))

tree = Node(8,
                Node(4,
                    Node(2,
                        Node(0, None, None),
                        Node(3, None, None)),
                    Node(6, None, None)),
                sub)

def is_sub_tree(tree, sub):
    while tree:
        if sub.value < tree.value:
            tree = tree.left
        elif sub.value > tree.value:
            tree = tree.right
        else:
            return True

    return False

assert is_sub_tree(tree, sub)
assert not is_sub_tree(tree, Node(13, None, None))

print('Done\n')
```

> [!INFO] See
> [[Cracking the coding interview]] 4.10
> [[Coding tasks]]

