---
aliases: 
created: 2023.11.24 10:31
updated: 2024.07.17 07:37
tags: [note, programming, typescript, snippet]
---

# Type of values of object

```typeScript
const store = {
    one: 'first',
    two: 'second',
    three: 'third',
}

type Values = (typeof store)[keyof typeof store]
// Type alias Values equals 'first' | 'second' | 'third'
```

> [!INFO] See
> [programming](programming.md)
