---
aliases: 
created: 2024.07.15 08:48
updated: 2024.07.17 07:37
tags: [note, CS, pattern]
---

# Adapter pattern

The Adapter pattern allows incompatible interfaces to work together. So basically it wraps some object to make it compatible with the consumer.

In some way similar to [Facade pattern](Facade%20pattern.md) , but the [Adapter pattern](Adapter%20pattern.md) focuses on making incompatible interfaces work together, while the Facade pattern simplifies usage by providing a unified interface to a set of interfaces in a subsystem.

```typeScript

interface ConsumerDetail  {
    do: VoidFunction
}

class Consumer {
    constructor(detail: ConsumerDetail){}
}

class Adaptee {
    perform(): void {}
}

class Adapter implements ConsumerDetail{
    constructor(private adaptee: Adaptee) {}

    do(): void {
        this.adaptee.perform();
    }
}


const adaptee = new Adaptee();
const adapted = new Adapter(adaptee);
const consumer = new Consumer(adapted)
```

> [!INFO] See
> [software-patterns](software-patterns.md)
