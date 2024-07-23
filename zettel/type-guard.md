---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.23 11:19
tags: [note, programming, typescript, snippet]
---

# Type guard

Guarantees an argument type

```typeScript
let unknownValue: unknown

unknownValue = 123

function isNumber(value: unknown): value is number {
  return (typeof value === 'number')
}

if(isNumber(unknownValue)){
    unknownValue.toFixed()
}
```

> [!INFO] See
> [programming](programming.md)
> [assertion-function](assertion-function.md)
