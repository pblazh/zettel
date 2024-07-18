---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, linked-list]
---

# Find N-th to the end element in a linked list

## Solution

```python
from dataclasses import dataclass

@dataclass
class Node():
    value: int
    next = None

@dataclass
class List():
    next = None

    def insert(self, node):
        if self.next:
            node.next = self.next
        self.next = node

    def __str__(self):
        out = ""
        current = self.next
        while current:
            out += f"{current.value}->"
            current = current.next
        return out


def find_nth_before(list, n):
    prev = list
    while list.next:
        list = list.next
        if n > 0:
            n -= 1
        else:
            prev = prev.next
    return prev.value if n == 0 else None

list = List()
list.insert(Node(5))
list.insert(Node(4))
list.insert(Node(3))
list.insert(Node(2))
list.insert(Node(1))
list.insert(Node(0))

assert find_nth_before(list, 0) == 5
assert find_nth_before(list, 1) == 4
assert find_nth_before(list, 2) == 3

print("\n")
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.2
> [Coding tasks](Coding%20tasks.md)
