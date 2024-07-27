---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.27 10:33
tags:
  - note
  - programming
  - typescript
  - snippet
review: 4 days
---

# Branded types

Gives a possibility to distinguish the origin of a value. And overcome some permissiveness of a [Structural typing](Structural%20typing).

```typeScript
// const __brand = Symbol('brand')
declare const __brand: unique symbol
export type Branded<T, B extends string> = T & { [__brand]: B }
// As brand symbol is not exported you can not accidently create a branded type

type Age = Branded<number, 'Age of a person'>
type Weight = Branded<number, 'Weight of a person'>

function printAge(age: Age) {
  console.log(age)
}

const age: Age = 8 as Age
const weight: Weight = 8 as Weight

printAge(age)

// @ts-expect-error
printAge(weight)

// @ts-expect-error
printAge(8)
```

The main idea is preventing misuse of value of same base type.

```typeScript
function printAgeAndWeight(age:number, weight: number){
    console.log(`Age is ${age} and weight is ${weight}`)
}

function printAgeAndWeightImproved(age:Age, weight: Weight){
    console.log(`Age is ${age} and weight is ${weight}`)
}

const age: Age = 8 as Age
const weight: Weight = 8 as Weight

printAgeAndWeight(weight, age)
// @ts-expect-error
printAgeAndWeightImproved(weight, age)

```

Match perfectly with type guards:

```typeScript

declare const __brand: unique symbol;
type Email = string & { [__brand]: "Email" };

const isEmail = (input: string): input is Email => input.includes("@");

const sendEmail = (email: Email, text: string) => {
  console.log(`Send ${text} to ${email}`);
};

const email = "john@mail.com";

if (isEmail(email)) {
  sendEmail(email, "Hello");
}
// @ts-expect-error
sendEmail(email, "Hello");

```
> [!INFO] See
> [programming](programming.md)
