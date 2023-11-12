---
created: 2023.08.03_08:39:30
updated: 2023.08.03_08:41:22
---

#note #programming #typescript #snippet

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
> [[Programming]]
> [[Assertion function]]
