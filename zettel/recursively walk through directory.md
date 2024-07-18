---
aliases: 
created: 2024.07.03 10:07
updated: 2024.07.17 07:37
tags: [note, programming, javascript, nodejs]
---

# Recursively walk trough directory

Walk over entries by using a [Generator function](Generator%20function.md) and a [async for loop](async%20for%20loop)

```javaScript

const fs = require("fs");
const path = require("path");

async function* walk(dir) {
    for await (const d of await fs.promises.opendir(dir)) {
        const entry = path.join(dir, d.name);
        if (d.isDirectory()) yield* walk(entry);
        else if (d.isFile()) yield entry;
    }
}

// Then, use it with a simple async for loop
async function main() {
    for await (const p of walk('/tmp/'))
        console.log(p)
}

```

> [!INFO] See
> [Programming](Programming.md)
