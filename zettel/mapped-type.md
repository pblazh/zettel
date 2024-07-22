---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 12:47
tags: [note, programming, typescript]
---

# Mapped type

A syntax to modify key: value object types

## Add an *optional* and remove *readonly* to all the fields of *T*

```typeScript
type Some<T> =
    { -readonly [ P in keyof T ] ?: T[P] }
```

## Add *getters* to a *T*

```typeScript
type Getters<T> = { 
    [K in keyof T as `get${Capitalize<string & K>`]: () => T[K] 
} 

type Person = { name: string; age: number } 

type LazyPerson = Getters<Person> 
// { 
//     getName: () => string 
//     getAge: () => number 
// }
```

## Remove wrong fields

```typeScript
type WithoutNames<T> = {
    [K in keyof T as Exclude<K 'firstName'|'lastName'>]: T[K]
}

type Person = {firstName: string, lastName: string, age:number}
type Unnamed = WithoutNames<Person>
// { age: number } 

```

> [!INFO] See
> [Programming](Programming.md)
