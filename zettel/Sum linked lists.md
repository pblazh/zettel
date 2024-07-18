---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, linked-list]
---

# Sum linked lists

Given that numbers are represented as linked lists where each digit is a node and nodes are in reverse order. Make a function which calculates sum and return a linked list of result.

## Example

`(7, 1, 6) + (5, 9, 2) = 617 + 295 = 912 = (2, 1, 9)`

Make function to sum linked lists stored in a forward order.

## Example

`(6, 1, 7) + (2, 9, 5) = 617 + 295 = 912 = (9, 1, 2)`

```python
from dataclasses import dataclass

@dataclass
class Node():
    value: int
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

def Llist(lst):
    head = None
    tail = None
    for n in lst:
        next = Node(n)
        if head:
            tail = append(tail, next)
        else:
            head = Node(n)
            tail = head
    return head

def add(a, b):
    sum = 0
    while a or b:
        a_value = a.value if a else 0
        b_value = b.value if b else 0

        sum = sum * 10 + a_value + b_value

        a = a.next if a else None
        b = b.next if b else None

    head = None
    while sum >= 1:
        new_head = Node(sum % 10 )
        append(new_head, head)
        head = new_head
        sum //= 10
    return head

one = Llist((7, 1, 6))
two = Llist((5, 9, 2))

assert to_str(add(one, two)) == ('->'.join(list(str(716 + 592))) + '->')
print("\n")
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.5
