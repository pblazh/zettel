---
aliases: 
created: 2024.07.17 07:29
updated: 2024.07.18 06:30
tags: [note, CS, pattern]
---

# State pattern

The State pattern is a behavioural design pattern that allows an object to alter its behaviour when its internal state changes.It achieves this by encapsulating states into separate classes and delegating the state-specific behaviour to these classes.

```typescript
interface State {
  handle(): State;
}

class StateOn implements State {
  handle() {
    console.log("Switching off.");
    return new StateOff();
  }
}

class StateOff implements State {
  handle() {
    console.log("Switching on.");
    return new StateOn();
  }
}

class Context {
  private state: State = new StateOff();

  request(): void {
    this.state = this.state.handle();
  }
}

// Example usage
const context = new Context();
context.request(); // Output: Switching on.
context.request(); // Output: Switching off.
```

> [!INFO] Open questions
> - Who should handle **transitions** states or context?
> - Are **states** allowed to have any internal **context** like some internal values?

In a some way [state-pattern](state-pattern.md) is very similar to the [strategy-pattern](strategy-pattern.md), but where **strategies** exposed to the consumer, states are internal.

> [!INFO] See
> [Software Patterns](software-patterns.md)
