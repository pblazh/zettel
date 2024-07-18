---
aliases: 
created: 2023.07.28 08:32
progress: FOLLOW
updated: 2024.07.17 07:37
tags: [coding-task, linked-list]
---

# Is linked list a palindrome

Check is given Is linked list a palindrome.

## Example

`('a', 'b', 'c', 'b', 'a')` is a palindrome

`('a', 'b', 'c')` is not

## Solution

Copy a linked list into reversed and than compare with the original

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

def is_palindrome(node):
    forward = node
    backward = None
    while forward is not None:
        back = Node(forward.value)
        append(back, backward)

        backward = back
        forward = forward.next

    forward = node
    while forward is not None and backward is not None:
        if forward.value != backward.value:
            return False
        forward = forward.next
        backward = backward.next

    return True

head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

assert is_palindrome(head)

print("\n")
```

# Follow up

You could copy only the first half of the list and then compare.

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.6
> [Coding tasks](Coding%20tasks.md)
