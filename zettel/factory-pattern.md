---
aliases: 
created: 2024.07.12 08:58
updated: 2024.07.18 06:11
tags: [note, CS, pattern, programming]
---

# Factory pattern

The Factory pattern is a creational design pattern that provides an interface for creating instances of classes without specifying the exact class to create.

Here is an example in TypeScript:

```typescript

type Product = {
    operation(): string;
}

abstract class Factory { abstract produce(): Product; }

class ConcreteProduct1 implements Product {
    operation(): string {
        return 'Product 1';
    }
}

class ConcreteProduct2 implements Product {
    operation(): string {
        return 'Product 2';
    }
}

class Product1Factory extends Factory {
    public produce(): Product {
        return new ConcreteProduct1();
    }
}

class Product2Factory extends Factory {
    public produce(): Product {
        return new ConcreteProduct2();
    }
}

const firstFactory = new Product1Factory();
const secondFactory = new Product2Factory();

const firstProduct = firstFactory.produce();
const secondProduct = secondFactory.produce();

firstProduct.operation();
secondProduct.operation();
```

Here `produce` is a [factory-method-pattern](factory-method-pattern.md)

However where [factory-method-pattern](factory-method-pattern.md) based on inheritance [Factory p*attern](Factory%20p*attern) is more about composition as often a concrete factory is used in [dependency-injection](dependency-injection.md)

> [!INFO] See
> [software-patterns](software-patterns.md)
