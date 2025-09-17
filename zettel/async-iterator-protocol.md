---
aliases: 
created: 2024.07.12 03:51
updated: 2024.07.21 09:30
tags: [note, javascript, programming]
---

# Async iterator protocol

Is very similar on [iterator protocol](iterator%20protocol.md) but instead of object it returns a [promise](promise.md) of an object.

```javaScript
(async function () {
  const iterator = {
    value: 0,

    async next() {
      this.value = Math.min(this.value + 1, 4);
      return { done: this.value > 3, value: this.value };
    },

    [Symbol.asyncIterator]() {
      return this;
    },
  };

  for await (const item of iterator) {
    console.log(item);
  }
})();

```

Using async generator
```javaScript
async function* asyncCounter() {
  let i = 0;
  while (i < 3) {
    await new Promise(r => setTimeout(r, 1000)); // wait 1s
    yield i++; // emit a value
  }
}

for await (const n of asyncCounter()) {
  console.log(n);
}
// Prints 0, 1, 2 (one per second)
```


> [!INFO] See
> [programming](programming.md)
