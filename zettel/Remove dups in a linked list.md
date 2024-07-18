---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, linked-list]
---

# Remove dups in a linked list

Remove duplicates from unsorted linked list.

How would you solve the problem if temporary buffer is not allowed?

## Solution

Iterate with one pointer from the beginning to the end and in the nested loop iterate with a second pointer from the first pointer to the end looking for collisions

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

def remove_duplicates(node):
    while node:
        left = node
        right = node.next
        if not right:
            return
        while right:
            if right.value == node.value:
                left.next = right.next
            left = left.next
            right = right.next
        node = node.next

head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

remove_duplicates(head)
assert to_str(head) == "1->2->3->"
```

## Insertion sort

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

def sort_list(head):
    def insert(head, node):
        previous = head
        current = head.next
        while current:
            if node.value <= current.value:
                previous.next = node
                node.next = current
                return
            previous = previous.next
            current = current.next
        previous.next = node

    sorted_list = Node(head.value)
    rest = head.next
    while rest:
        insert(sorted_list, Node(rest.value))
        rest = rest.next
    return sorted_list


head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

sorted_list = sort_list(head)
assert to_str(sorted_list) == "1->1->2->2->3->"
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.1
> [Coding tasks](Coding%20tasks.md)
