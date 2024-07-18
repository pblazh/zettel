---
aliases: 
created: 2024.07.14 12:31
updated: 2024.07.17 07:37
tags: [note, CS, pattern]
---

# Null object pattern

It is a design pattern where a null object is used to represent the absence of an object instance. Could be useful to not check later the absence of an object.

```typescript
type Command = {
    execute: VoidFunction
}

const nullObject {
    execute : () => {}
}

button.onClick = nullObjet
```

> [!INFO] See
> [software-patterns](software-patterns.md)
