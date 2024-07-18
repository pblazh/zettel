---
aliases: 
created: 2024.07.11 08:37
updated: 2024.07.17 07:37
tags: [note, CS, pattern, programming]
---

# Factory method pattern

It is a creational design pattern that provides an interface for creating instances of a class, but allows subclasses to alter the type of objects that will be created.

```TypeScript
type Thing =  { name: string, improve: () => void, adjust: () => void }

absract class Builder {
    public static build(){
        const thing = this.create()
        thing.improve()
        thing.ajust()
        return thing;
    }
    abstract create(){}
}
class ConcreteBuilder extends Builder {
    create() {
        return { name: "Concrete Thing", improve: () => {}, adjust: () => {} };
    }
}

const concreteThing =  ConcreteBuilder.build()
```

> [!INFO] See
> [software-patterns](software-patterns.md)
