---
aliases: 
created: 2023.08.25 08:54
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task]
---
---
created: 2024.07.22 12:36
updated: 2024.07.22 12:36
tags:
  - note
---

# If tree is balanced

> [!INFO] See

# If tree is balanced

Check if [tree](tree.md) is a [Tree > Balanced tree](tree.md#Balanced%20tree) Here the [tree](tree.md) is balanced means the depth of branches not differs in more than one

## Solution

Go recursively and calculate and if balanced

```python
from collections import namedtuple

Node = namedtuple("Node", "value, left, right")

#       Balanced
#        8   
#      /   \
#     4     10
#    / \    / \
#   2   6  9  12
#  / \
# 0   3

#       Unbalanced
#        8   
#      /   \
#     4     10
#    / \ 
#   2   6
#  / \
# 0   3

zero =  Node(0, None, None)
three =  Node(3, None, None) 
two =  Node(2, zero, three) 
six =  Node(6, None, None) 
nine =  Node(9, None, None) 
twelve =  Node(12, None, None) 

balanced = Node(8, 
                Node(4, 
                    two, 
                    six), 
                Node(10, 
                    nine, 
                    twelve))

unbalanced = Node(8, 
                Node(4, 
                    two, 
                    six), 
                Node(10, 
                    None, 
                    None))

def is_balanced(tree):
    def is_balanced_rec(tree):
        if not tree:
                return True, 0
       
        left_balanced, left_depth = is_balanced_rec(tree.left)
        right_balanced, right_depth = is_balanced_rec(tree.right)

        return (
            abs(left_depth- right_depth) <= 1,
            max(left_depth, right_depth)+1
        )

    is_balanced, _ = is_balanced_rec(tree)
    return is_balanced

assert is_balanced(balanced)
assert not is_balanced(unbalanced)

print('Done\n')
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 4.4
> [coding-tasks](coding-tasks.md)
