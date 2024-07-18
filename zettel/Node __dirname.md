---
aliases: 
created: 2024.04.26 12:04
updated: 2024.07.17 07:37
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
> [Hints](Hints.md)
