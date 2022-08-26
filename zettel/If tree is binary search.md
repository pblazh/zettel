---
created: 2022.08.25
progress: PENDING
---
#coding-task 

# If tree is binary search
Check if a tree is a [[Tree#Binary search tree]]

#### Solution:
Solution description
```Python
import sys


BST = [
        8,   
#     /   \
     3,    10,
#   / \    / \
   2,  6, 9, 12,
# / \
 0,  1, None, None, None, None, None, None]

def is_BST(tree, i=0):
    if len(tree) == 0: 
        return sys.max_int, -sys.max_int, True

    own = tree[i]
    if len(tree) == 1: 
        return own, own, True

    if not own:
        return sys.max_int, -sys.max_int, True

    depth = 0


    min_left, max_left, left_is_bst = is_BST(tree, 1)
    min_right, max_right, right_is_bst = is_BST(tree, 2)

    return 
        min(min_left, min_right), 
        max(max_left, max_right),
        (
            max_left <= own 
            and left_is_bst 
            and min_right > own 
            and right_is_bst
        )


print(is_BST(BST))

assert True
print('\n')
```

> [[Cracking the coding interview]] 4.5