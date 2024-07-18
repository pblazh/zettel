---
aliases: 
created: 2024.07.15 08:57
updated: 2024.07.17 07:37
tags: [note, CS, pattern]
---

# Template Method pattern

The Template Method pattern is a behavioural design pattern that defines the skeleton of an algorithm in a method, deferring some steps to subclasses.

It might also define **hooks** which are points in the algorithm where subclasses can provide additional functionality, but it's optional.

In a some way it is similar to the [Strategy pattern](Strategy%20pattern.md), but it uses [inheritance](inheritance) and focuses on defining the overall algorithm structure allows subclasses to override specific steps, rather than encapsulating entire algorithms as in the [Strategy pattern](Strategy%20pattern.md) which uses [delegation](delegation)

```typescript
abstract class Algorithm {
    public do(): void {
        this.base1();
        this.required1();
        this.base2();
        this.hook1();
        this.required2();
        this.base3();
        this.hook2();
    }

    private base1(): void { }
    private base2(): void { }
    private base3(): void { }

    protected abstract required1(): void;
    protected abstract required2(): void;

    protected hook1(): void { }
    protected hook2(): void { }
}

class Variant1 extends Algorithm {
    protected required1(): void { }
    protected required2(): void { }
}

class Variant2 extends Algorithm {
    protected required1(): void { }
    protected required2(): void { }

    protected hook2(): void { }
}

function clientCode(algorithm: Algorithm) {
    algorithm.do();
}

clientCode(new Variant1());
clientCode(new Variant2());
```

> [!INFO] See
> [software-patterns](software-patterns.md)
