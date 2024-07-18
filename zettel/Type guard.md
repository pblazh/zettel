---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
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
> [Programming](Programming.md)
> [Assertion function](Assertion%20function.md)
