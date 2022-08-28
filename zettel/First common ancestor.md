---
created: 2022.08.25
progress: PENDING
---
#coding-task #tree 

# First common ancestor
Find a common ancestor of two nodes in a [[Tree#Binary search tree]].

#### Solution:
Solution description
```Python
import sys
from collections import namedtuple

Node = namedtuple("Node", "value left right")

#       BST
#        8   
#      /   \
#     4     10
#    / \    / \
#   2   6  9  12
#  / \
# 0   3

zero =  Node(0, None, None), 
three =  Node(3, None, None), 
two =  Node(2, zero, three), 
six =  Node(6, None, None), 
nine =  Node(9, None, None), 
twelve =  Node(12, None, None), 

BST = Node(8, 
                Node(4, 
                    two, 
                    six), 
                Node(10, 
                    nine, 
                    twelve))

def first_common_ancestor(a, b):
    return None

assert True
print('\n')
```

> [[Cracking the coding interview]] 4.8