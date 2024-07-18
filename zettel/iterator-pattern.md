---
aliases: 
created: 2024.07.17 07:47
updated: 2024.07.18 06:29
tags: [note, CS, pattern]
---

# Iterator pattern

The iterator pattern allows sequential access to elements without exposing the underlying structure.

```typeScript
class ConcreteIterator<T> {
  private index: number = 0;
  constructor(private collection: T[]) {}

  hasNext(): boolean {
    return this.index < this.collection.length;
  }
  next(): T {
    if (this.index >= this.collection.length) {
      throw new Error("Stop iteration");
    }
    return this.collection[this.index++];
  }
}

const iter = new ConcreteIterator([1, 2, 3]);
while (iter.hasNext()) {
  console.log(iter.next());
}
```

However concrete implementations might differ

> [!INFO] See
> [JavaScript Iterator protocol](iterator%20protocol.md)
> [Software Patterns](software-patterns.md)
