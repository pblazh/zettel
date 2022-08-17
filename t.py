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
    if len(head) == 1:
        return head
    return head

head = Node(1)
tail = append(head, Node(2))
tail = append(tail, Node(3))
tail = append(tail, Node(2))
tail = append(tail, Node(1))

sorted_list = sort_list(head)
print(sotred_list)

print("\n")
