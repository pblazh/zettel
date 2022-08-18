---
created: 2022.08.13
progress: PENDING
---
#coding-task #linked-list

# Sum linked lists
Given that numbers are represented as linked lists where each digit is a node and nodes are in reverse order. Make a function which calculates sum and return a linked list of result.

###### Example:
`(7, 1, 6) + (5, 9, 2) = 617 + 295 = 912 = (2, 1, 9)` 

Make function to sum linked lists stored in a forward order.

###### Example:
`(6, 1, 7) + (2, 9, 5) = 617 + 295 = 912 = (9, 1, 2)` 

```Python
def sum_reverse(a, b):
    return a

assert sum_reverse(Llist(7, 1, 6), Llist(5, 9, 2)) == Llist(2, 1, 9)
assert sum_forward(Llist(6, 1, 7), Llist(2, 9, 5)) == Llist(9, 1, 2)

print("\n")
```

> [[Cracking the coding interview]] 2.5