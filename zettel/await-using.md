---
created: 2025.09.22 17:04
updated: 2025.09.22 17:04
aliases:
  - await using
tags:
  - note
  - programming
  - nodejs
---

# await using

An `await using` declares an async disposable resource that's tied to the lifetime of the variable's scope (block, function, module, etc.). When the scope exits, the resource is disposed of asynchronously.

```javaScript
import fs from "node:fs/promises";

async function example() {
  await using file = await fs.open("example.txt", "r");
  console.log(await file.read());
  // Before `file` goes out of scope, it is disposed by calling `file[Symbol.asyncDispose]()` and awaited.
}
```
> [!INFO] See
