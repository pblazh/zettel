---
created: 2023.11.17 03:36
updated: 2023.11.17 03:49
---

#note #programming #hint #javascript #testing

# Mock es modules with Jest

When use `__mocks__` with Jest to to override the beahavior.

```javaScript
jest.mock('../common/messagging/MessageBus', () => {
  // Require the original module to not be mocked...
  const originalModule = jest.requireActual('../common/messagging/__mocks__/MessageBus')

  return {
    someNewValue: true, // Use it when dealing with esModules
    ...originalModule,
  }
})
```

> [!INFO] See
> [[Programming]]
