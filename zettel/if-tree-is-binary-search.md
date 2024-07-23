---
aliases: 
created: 2023.08.25 08:54
progress: DONE
updated: 2024.07.22 12:37
tags: [coding-task]
---

# If tree is binary search

Check if a [tree](tree.md) is a [Tree > Binary search tree](tree.md#Binary%20search%20tree)

## Solution

Go recursively and check if left subtree is BST and right subtree is BST and max left value <= own value and min right value > than own value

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

BST = Node(8,
                Node(4,
                    Node(2,
                        Node(0, None, None),
                        Node(3, None, None)),
                    Node(6, None, None)),
                Node(10,
                    Node(9, None, None),
                    Node(12, None, None)))

#   NOT BST
#        8
#      /   \
#     4     10
#    / \    / \
#   2   6  9   1
#  / \
# 0   3

NOT_BST = Node(8,
                Node(4,
                    Node(2,
                        Node(0, None, None),
                        Node(3, None, None)),
                    Node(6, None, None)),
                Node(10,
                    Node(9, None, None),
                    Node(1, None, None)))

def is_BST(tree):
    def is_BST_rec(tree):
        if not tree:
            return True, sys.maxsize, -sys.maxsize

        bst_left, min_left, max_left = is_BST_rec(tree.left)
        bst_right, min_right, max_right = is_BST_rec(tree.right)

        is_bst = (
            max_left <= tree.value
            and bst_left
            and min_right > tree.value
            and bst_right
        )

        minimum = min(min_left, min_right, tree.value)
        maximum = max(max_left, max_right, tree.value)

        return is_bst, minimum, maximum

    return is_BST_rec(tree)[0]


assert is_BST(BST)
assert not is_BST(NOT_BST)
print('Done\n')

```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 4.5
> [coding-tasks](coding-tasks.md)
