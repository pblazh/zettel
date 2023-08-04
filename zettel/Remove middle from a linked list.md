---
created: 2022.08.18_04:08:24
progress: DONE
updated: 2023.08.04_09:04:16
---

#coding-task #linked-list

# Remove middle from a linked list

#### Example

Given: a list and a node remove it from the list

```mermaid
flowchart LR
    A --> B --> C --> D --> E
```

```mermaid
flowchart LR
    C
```

Result

```mermaid
flowchart LR
    A --> B --> D --> E
```

#### Solution:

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

def remove_a_node(list, node):
    prev = list
    list = list.next
    while list is not None:
        if list == node:
            list = list.next
            prev.next = list

        prev = list
        list = list.next

head = Node(1)
tail = append(head, Node(2))
middle = tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

remove_a_node(head, middle)
assert to_str(head) == "1->2->2->1->"

print("\n")
```

### Follow up:

Remove the value if only link to a node is given, and it is not the last and the first node

#### Solution

 As it is not possible to change a previous node link the only option is move values of nodes.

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

def remove_a_node(node):
    node.value = node.next.value
    node.next = node.next.next

head = Node(1)
tail = append(head, Node(2))
middle = tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

remove_a_node(middle)
assert to_str(head) == "1->2->2->1->"

print("Done")
```

> [!INFO] See
> [[Coding tasks]]
> [[Cracking the coding interview]] 2.3

