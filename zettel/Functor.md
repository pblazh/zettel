---
created: 2022.12.23
---
#note #functional-programming 

# Functor
A function which transforms `Wrapped A` into a `Wrapped B`

```typescript
type Lift = <A extends {}, B extends {}>(c: (a: A) => B) => (a: A[]) => B[];

const lift: Lift = (converter) => (arr) => arr.map(converter);

const fString = lift(String); // <- Functor

console.log(fString([1, 2, 3])); // ['1', '2', '3']
```