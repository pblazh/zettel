---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, linked-list]
---

# Linked list loop detection

Make a function which given a linked list with a loop returns a first element of the loop.

## Example

```mermaid
flowchart LR
A --> B --> C --> D --> E --> F --> G --> C
```

Given this linked list returns:

```mermaid
flowchart LR
C
```

## Solution

```python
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

## Detect a beginning of a loop

When standing inside the loop:

- count a length of a loop by moving one pointer till intersected with another one counting steps
- set one pointer to the beginning of a list and another one loops length steps futher
- move this simultaneously with a pace of one
- as distance between those pointers is the length of a loop that means that when the left pointer is on a beginning of a loop the second one is `n + loop` which means exactly same point.

```python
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
            break

    if not fast: # there is no loop
        return None

    ## slow and fast are inside the loop
    ## now count the length of a loop
    fast = fast.next
    loop_count = 1
    while slow != fast:
        fast = fast.next
        loop_count += 1

    # set fast to the begining of a list
    slow = fast = lst
    # move fast `loop length` steps futher
    for _ in range(loop_count):
        fast = fast.next
    # move both simultaniously untill met at the beginning
    while slow != fast:
        slow = slow.next
        fast = fast.next

    return fast

c = Node('C')
head = Node('A')
tail = append(head, Node('B'))
tail = append(tail, c)
tail = append(tail, Node('D'))
tail = append(tail, Node('E'))
tail = append(tail, Node('F'))
tail = append(tail, Node('G'))
tail = append(tail, c)

assert get_loop(head).value == 'C'

print('\n')
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.8
> [Coding tasks](Coding%20tasks.md)
