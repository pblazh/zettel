---
created: 2022.08.13
progress: TODO
---
#coding-task 

# Are linked lists intersecting
Two linked lists are intersecting if they contains at leas one common node. (By reference, not by value)

```Python
def are_intersecting(a, b):
    return None

common = Node('common')
a = Llist(Node('a'), common, Node('b'))
b = Llist(Node('c'), Node('d'), common)

assert are_intersecting(a, b) == common

print("\n")
```

> [[Cracking the coding interview]] 2.7