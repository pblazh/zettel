---
created: 2023.07.06_12:06:36
updated: 2023.07.25_06:37:37
---

#note #programming #data-structure

# Vector Vs Linked list [[Data structure]]

In practice Vector is always faster than a linked list, even [[Big O]] analysis say differently. It is because a vector is placed in a continues memory which is cached by a processor where in a linked list pointers to a different addresses in a heap cause a lot of cache misses.

(C) Bjarne Stroustrup

> [!INFO] See
> [[Programming]]