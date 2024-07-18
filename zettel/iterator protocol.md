---
created: 2024.07.12 03:41
updated: 2024.07.17 07:37
aliases:
  - JavaScript iterable protocol
tags: [note, javascript, programming]
---

# JavaScript iterator protocol is

[JavaScript iterable protocol](iterable%20protocol.md) is an object with a method `[Symbol.iterator]` which returns an object conforming an [iterator protocol](iterator%20protocol.md)

It gives a way to define a sequence and potentially iterate over it.

```javaScript
const iterator = {
    value: 0,

    next() {
      this.value = Math.min(this.value + 1, 4);
      return { done: this.value > 3, value: this.value };
    },

    [Symbol.iterator]() {
      return this;
    },
  };

  for (const item of iterator) {
    console.log(item);
  }

```

> [!INFO] See
> [Programming](Programming.md)
> [Iterator pattern](Iterator%20pattern.md)
