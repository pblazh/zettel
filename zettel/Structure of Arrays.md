---
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
aliases:
    - Structure of Arrays
    - SoA
    - Array of Structures
    - AoS
tags: [note, programming, data-structure, perfomance]
---

# Structure of Arrays

The way to store multiple records in memory which is opposed to the [Array of Structures](Array%20of%20Structures). Under some circumstances **SoA** is much faster due to memory different memory layout, cache prediction etc.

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
> [Programming](Programming.md)
