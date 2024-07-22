---
aliases: 
created: 2024.04.26 12:04
updated: 2024.07.22 12:53
tags: [note, hint, javascript, nodejs]
---

# Node \_\_dirname

`__dirname` alternative for the es module

```js
import {dirname} from 'node:path'
import {fileURLToPath} from 'node:url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
```
> [!INFO] See
> [hints](hints.md)
