---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.21 09:29
tags: [coding-task]
---

# Are linked lists intersecting

Two linked lists are intersecting if they contains at least one common node. (By reference, not by value)

## Solution

If lists are intersecting they have the same last node.

```python
from collections import namedtuple

Node = namedtuple('Node', 'value, next')

tail = Node('d',Node('e',Node('f', None)))
left = Node('a',Node('b',Node('c', tail)))
right = Node('B',Node('C', tail))
middle = Node('B',Node('C', None))

def count_till_last(a):
    '''Find a last node and count the length'''
    cnt = 0
    while a.next is not None:
        a = a.next
        cnt += 1
    return a, cnt

def get_intersection(a, b):
    a_last, a_cnt = count_till_last(a)
    b_last, b_cnt = count_till_last(b)

    if a_last is not b_last:
        return None

    # Skip the longest list to be able traverse
    # simultaneously and compare nodes
    if a_cnt > b_cnt:
        for _ in range(a_cnt - b_cnt):
            a = a.next
    elif b_cnt > a_cnt:
        for _ in range(b_cnt - a_cnt):
            b = b.next

    # Looking for a fork
    while a is not b:
        a = a.next
        b = b.next

    return a

assert get_intersection(left, right) == tail
assert get_intersection(left, middle) == None

print('Done\n')
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 2.7

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
