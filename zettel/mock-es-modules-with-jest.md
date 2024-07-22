---
aliases: 
created: 2023.11.17 03:36
updated: 2024.07.22 12:48
tags: [note, programming, hint, javascript, testing]
---

# Mock es modules with Jest

When use `__mocks__` with Jest to to override the behaviour.

```javaScript
jest.mock('../common/messagging/MessageBus', () => {
  // Require the original module to not be mocked...
  const originalModule = jest.requireActual('../common/messagging/__mocks__/MessageBus')

  return {
    ...originalModule,
    someNewValue: true, // Use it when dealing with esModules
  }
})
```

> [!INFO] See
> [programming](programming.md)
