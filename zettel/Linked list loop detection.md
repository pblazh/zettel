---
created: 2022.08.13
progress: PENDING
---
#coding-task #linked-list  

# Linked list loop detection
Make a function which given a linked list with a loop returns a first element of the loop.

#### Example:
```mermaid
flowchart LR
A --> B --> C --> D --> E --> F --> G --> C
```

Given this linked list returns:
```mermaid
flowchart LR
C
```
#### Solution:
```Python
from dataclasses import dataclass

@dataclass
class Node():
    value: str
    next = None

def to_str(node):
    out = ""
    while node:
        out += f"{node.value}->"
        node = node.next
    return out

def append(root, right):
    root.next = right
    return right

def get_loop(lst):
    slow = lst
    fast = lst
    while slow and fast:
        slow = slow.next
        fast = fast.next.next if fast.next else fast.next
        if slow == fast:
            return slow
    return None

c = Node('C')
head = Node('A')
tail = append(head, Node('B'))
tail = append(tail, c)
tail = append(tail, Node('D'))
tail = append(tail, Node('E'))
tail = append(tail, Node('F'))
tail = append(tail, Node('G'))
tail = append(tail, c)

print(get_loop(head).value)

print("\n")
```

>   [[Cracking the coding interview]] 2.8