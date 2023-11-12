---
created: 2023.08.03_08:37:46
updated: 2023.08.03_08:39:06
---

#note #programming #typescript #snippet

# Assertion function

The variant of a [[Type guard]]

```typeScript
let unknownValue: unknown

unknownValue = 123

function isNumber(value: unknown): asserts value is number {
  if (typeof value !== 'number') throw Error('Not a number')
}

isNumber(unknownValue)

unknownValue.toFixed()
```

> [!INFO] See
> [[Programming]]
