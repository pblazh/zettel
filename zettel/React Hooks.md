---
created: 2024.01.26 08:39
updated: 2024.02.01 12:55
created_: 2024-01-26_{{time24}}
updated_: 2024-01-26_{{time24}}
---

.

#note #programming #javascript #react

# React Hooks

- **useId** - generates a random string which is always the same for that call of that hook.
- **useDebugValue** - add a custom label to a hook in dev tools
- **useDeferredValue** - acts similar to *useState*, but first cause render with an old value and with a delay with a new value
- **useImperativeHandle** - create a custom *ref* to use with *forwardRef* render method. Could be used to expose component *methods*
- **useInsertionEffect** - used to insert something into DOM before the render
- **useLayoutEffect** - is a version of useEffect that fires before the browser repaints the screen. Called after the render and before updating DOM
- **useReducer** - lets you add a reducer to your component.
- **useTransition** - acts as *useState* but interrupted , skip other slow renders caused but this one so lets you update the state without blocking the UI (Helps if *render* function is slow)
- **useSyncExternalStore** - lets you subscribe to an external data store.

> [!INFO] See
