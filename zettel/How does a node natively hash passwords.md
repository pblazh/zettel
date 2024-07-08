---
created: 2024.06.30 01:29
updated: 2024.07.08 05:03
review: 1 week
---

#note #job-interview #nodejs #javascript

# How does a node natively hash passwords and in what cases are dependencies needed for this?

Node.js natively hashes passwords using the `crypto` module. Dependencies are needed when more advanced hashing algorithms or functionalities are required.

For example, when additional security measures like salting or key stretching are necessary.

Another situation when external library is needed is when nodejs is built without crypto support

> [!INFO] See
> [[Technical Interview questions]]
