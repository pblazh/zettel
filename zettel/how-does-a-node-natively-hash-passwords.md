---
aliases: 
created: 2024.06.30 01:29
updated: 2024.07.17 09:54
review: 3 weeks
tags: [note, job-interview, nodejs, javascript]
---

# How does a node natively hash passwords and in what cases are dependencies needed for this?

[Node](Node) natively hashes passwords using the `node:crypto` module.

```javaScript
const { createHash } = require('node:crypto');

const hash = createHash('sha256');

hash.update('some data to hash');
console.log(hash.digest('hex'));
```

Dependencies are needed when more advanced hashing algorithms or functionalities are required.

For example, when additional security measures like salting or key stretching are necessary.

Another situation when external library is needed is when nodejs is built without crypto support

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
