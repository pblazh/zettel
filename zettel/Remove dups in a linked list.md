---
created: 2022.08.13
progress: TODO
---
#coding-task #linked-list  

# Remove dups in a linked list
Remove duplicates from unsorted linked list.
How would you solve the problem if temporary buffer is not allowed?

#### Solution:
```Python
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

def dedup(head):
    previous = head
    current = head.next
    while current:
        if previous.value == current.value:
            previous.next = current.next
            current = current.next
        previous = previous.next
        current = current.next


head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

sorted_list = sort_list(head)
dedup(sorted_list)
# print(to_str(sorted_list))
assert to_str(sorted_list) == "1->2->3->"

print("\n")
```

> [[Cracking the coding interview]] 2.1
