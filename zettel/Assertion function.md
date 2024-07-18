---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, programming, typescript, snippet]
---

# Assertion function

The variant of a [Type guard](Type%20guard.md)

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
> [Programming](Programming.md)
