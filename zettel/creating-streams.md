---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:07
review: 1 month
tags: [note, job-interview, javascript]
---

# What is the difference between creating a `Stream` with `extends` vs. passing `read`, `write`, or `transform` function to a revealing constructor?

When creating a `Stream` with `extends`, you are using inheritance to extend the functionality of the base class, while passing functions to a revealing constructor allows for more flexibility and customisation by defining specific behaviours.

## Inheritance

```javaScript
const { Writable } = require('node:stream');

class MyWritable extends Writable {
  constructor({ highWaterMark, ...options }) {
    super({ highWaterMark });
    // ...
  }
}
```

## Composition

```javaScript
const { Writable } = require('node:stream');

const myWritable = new Writable({
  construct(callback) {
    // Initialize state and load resources...
  },
  write(chunk, encoding, callback) {
    // ...
  },
  destroy() {
    // Free resources...
  },
}); 
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
