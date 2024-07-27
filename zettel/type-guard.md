---
aliases:
  - Type guard
  - TypeScript type guard
created: 2023.08.25 08:54
updated: 2024.07.27 11:17
tags:
  - note
  - programming
  - typescript
  - snippet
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
> [Programming](programming.md)
> [TypeScript](typescript.md)
> [TypeScript assert](typescript-assert.md)
> [TypeScript branded types](branded-types.md)
