---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:30
tags: [note, programming]
---

# Functor

A function which transforms `Wrapped A` into a `Wrapped B`

```typescript
type Lift = <A extends {}, B extends {}>(c: (a: A) => B) => (a: A[]) => B[];

const lift: Lift = (converter) => (arr) => arr.map(converter);

const fString = lift(String); // <- Functor

console.log(fString([1, 2, 3])); // ['1', '2', '3']
```

> [!INFO] See
> [programming](programming.md)
