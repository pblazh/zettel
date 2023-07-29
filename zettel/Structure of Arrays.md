---
created: 2023.07.27_06:14:53
updated: 2023.07.29_11:29:43
aliases:
    - Structure of Arrays
    - SoA
    - Array of Structures
    - AoS
---

#note #programming

# Structure of Arrays

The way to store multiple records in memory which is opposed to the [[Array of Structures]]. Under some circumstances **SoA** is much faster due to memory different memory layout, cache prediction etc.

```javaScript
const SoA = {
    name: ['John', 'Jack', 'Jane'],
    age: [10, 11, 12]
}

const AoS = [
    { name: 'John', age: 10 },
    { name: 'Jack', age: 11 },
    { name: 'Jane', age: 12 },
]
```

> [!INFO] See
> [[Programming]]