---
aliases: 
created: 2024.07.02 09:34
updated: 2024.07.17 09:01
review: 2 weeks
tags: [note, job-interview, nodejs]
---

# What anti-patterns (or examples of bad style) of programming for node.js can you give?

- **Java style**: Abstract classes, inheritance, etc
- **Callback hell**: Make a lot of inline callbacks
- **Blocking the event loop**: overusing *Sync* operations
- **Mixing synchronous and asynchronous code indiscriminately**: putting to much logic into event handlers
- **Not handling errors properly**: Not *errors first* approach
- **Not utilising streaming** for handling large data efficiently.
- **Managing dependencies and versions wrong**: Not following [semver](semantic%20verioning). Not fixing exact dependences versions. Not utilising *peer* dependencies
- **Open/Close principle** is violated.
- **Overusing enums**: Using *enum*s instead of *union*s in TS
- **Overusing await**: multiple *await*s instead of *Promise.all*
- **Omitting error handling of asynchronous operations**.
- **Omitting error handling of callback functions**.
- **Using external dependencies instead of built-in Node.js modules**
- **Not validating input**: Especially JSON which comes from the outside

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
