---
created: 2023.08.27_10:11:39
updated: 2023.08.27_10:22:36
---

#note #programming #typescript

# Branded types

Gives a possibility to distinguish the origin of a value. And overcome some permissiveness of a structural typing.

```typeScript
const brand = Symbol('brand')
export type Branded<T, B extends string> = T & { [brand]: B }
// As brand symbol is not exported you can not accidently create a branded type

type Age = Branded<number, 'Age of a person'>
type Weight = Branded<number, 'Weight of a person'>

const age: Age = 8 as Age
const weight: Weight = 8 as Weight

function printAge(age: Age) {
  console.log(age)
}

printAge(age)

// @ts-expect-error
printAge(weight)

// @ts-expect-error
printAge(8)
```

> [!INFO] See
> [[Programming]]