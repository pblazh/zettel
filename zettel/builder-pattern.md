---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, programming, pattern, CS]
---

# Builder pattern

Could be used if some additional logic is needed during a creation of an object.

```typescript
class Person{
    name?: string
    age?: number
    constructor(builder:Builder){
        this.name = builder.name
        this.age = builder.age
    }
}

class Builder{
    name?: string
    age?: number

    setName(name:string): Builder{
        this.name = name
    }

    setAge(age:number): Builder{
        this.age = age
    }

    build():Person{
        return new Person(this)
    }
}

const john:Person = new Builder()
    .setName('John')
    .setAge(10)
    .build()
```

> [!INFO] See
> [software-patterns](software-patterns.md)
