---
created: 2023.07.26_11:08:51
updated: 2023.07.26_12:06:15
---

#note #programming #pattern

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
> [[Software patterns]]