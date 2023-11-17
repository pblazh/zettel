---
created: 2023.11.17 03:36
updated: 2023.11.17_15:36:35
---

#note #programming #hint #javascript #testing

# Mock es modules with Jest

When use `__mocks__` with Jest to mock ES-module flag `__esModule` has to be set true.

```javaScript
jest.mock('../common/messagging/MessageBus', () => {
  // Require the original module to not be mocked...
  const originalModule = jest.requireActual('../common/messagging/MessageBus')

  return {
    __esModule: true, // Use it when dealing with esModules
    ...originalModule,
  }
})
```

> [!INFO] See
> [[Programming]]
