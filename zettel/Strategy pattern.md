---
created: 2024.07.15 09:09
updated: 2024.07.15 09:12
---

#note #CS #pattern

# Strategy pattern

The Strategy pattern is a behavioural design pattern that enables selecting an algorithm at runtime from a family of algorithms.

```typescript
interface Strategy {
  execute(): void;
}

class Strategy1 implements Strategy {
  execute() {
    console.log("Step 1");
    console.log("Step 2");
    console.log("Step 3");
  }
}

class Strategy2 implements Strategy {
  execute() {
    console.log("Step 3");
    console.log("Step 1");
  }
}

class Context {
  private strategy: Strategy;

  constructor(strategy: Strategy) {
    this.strategy = strategy;
  }

  executeStrategy() {
    this.strategy.execute();
  }
}

const context = new Context(new ConcreteStrategy1());
context.executeStrategy();

context.strategy = new ConcreteStrategy2();
context.executeStrategy();
```

> [!INFO] See
> [[Software patterns]]
