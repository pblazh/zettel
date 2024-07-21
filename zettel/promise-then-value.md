---
aliases: 
created: 2024.07.19 08:51
updated: 2024.07.21 08:20
tags:
  - note
  - job-interview
review: 2 weeks
---

# What does promise.then(some value) do?

It does nothing, just skipped.

```javaScript
Promise
.resolve("a")
.then((p) => p + "b")
.then("c") // <-- skipped
.then((p) => p + "d")
.then(console.log);

// Prints "abd"
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
