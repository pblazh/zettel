---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:55
tags:
  - note
  - job-interview
  - javascript
review: 3 weeks
---

# Why do we need a module called a module, namely `node:module`?

This module is needed to represent and interact with modules in the [Node](Node) runtime environment. You could check `globalPaths` , `builtinModules` etc

In each module, there is a `module` variable which is a reference to the object representing the current module.

```js
const EventEmitter = require('node:events');

module.exports = new EventEmitter();

setTimeout(() => {
  module.exports.emit('ready');
}, 1000);
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
