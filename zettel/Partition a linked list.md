---
aliases: 
created: 2023.07.28 08:32
progress: FOLLOW
updated: 2024.07.17 07:37
tags: [coding-task, linked-list, 1, 2, 3]
---

# Partition a linked list

## Example

Given: a list and a value partition the list by that value

```
5 and 3 -> 5 -> 8 -> 5 -> 10 -> 2 -> 1
```

Result

```
3 -> 1 -> 2 -> 5 -> 5 -> 8 -> 10
```

## Solution

Iterate over a given linked list and create three lists with elements which are less, more or equal to a given value. Then glue those three lists together.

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

def partition(head, n):
    less_head = less_tail = Node(0)
    equal_head = equal_tail = Node(0)
    more_head = more_tail = Node(0)

    while head:
        if head.value < n:
            less_tail = append(less_tail, Node(head.value))
        if head.value == n:
            equal_tail = append(equal_tail, Node(head.value))
        if head.value > n:
            more_tail = append(more_tail, Node(head.value))

        head = head.next

    append(less_tail, equal_head.next)
    append(equal_tail, more_head.next)
    return less_head.next

head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

patitioned = partition(head, 2)
assert to_str(patitioned) == "1->1->2->2->3->"

print("\n")
```

## Solution

Iterate over the linked link and all the elements which are smaller than `n` prepend to the beginning of the list, and all the ones which are bigger append to the end.

## Solution

Solve recursively

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.4
> [Coding tasks](Coding%20tasks.md)
