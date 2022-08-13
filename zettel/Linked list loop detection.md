---
created: 2022.08.13
progress: TODO
---
#coding-task #linked-list  

# Linked list loop detection
Make a function which given a linked list with a loop returns a first element of the loop.

#### Example:
```mermaid
flowchart LR
A --> B --> C --> D --> E --> C
```

Given this linked list returns:
```mermaid
flowchart LR
C
```
#### Solution:
```Python
def get_loop(lst):
    return None

C = Node('C')
lst = Llist(Node('A'), Node('B'), C, Node('D'), Node('E'), C )

assert get_loop(lst) == C

print("\n")
```

>   [[Cracking the coding interview]] 2.8