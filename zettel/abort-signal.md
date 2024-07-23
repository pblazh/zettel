---
aliases: 
created: 2024.07.23 01:12
updated: 2024.07.23 01:28
tags:
  - note
  - javascript
---

# AbortSignal

- `AbortSignal.abort()` - Returns an AbortSignal instance that is already set as aborted.
- `AbortSignal.any()` - Returns an AbortSignal that aborts when any of the given abort signals abort.
- `AbortSignal.timeout()` - Returns an AbortSignal instance that will automatically abort after a specified time.

```javaScript
try {
  const controller = new AbortController();
  const timeoutSignal = AbortSignal.timeout(5000);
  const signal: AbortSignal.any([controller.signal, timeoutSignal])

  signal.addEventListener("abort", console.log);

  const res = await fetch(url, { signal });

  const body = await res.json();
} catch (e) {
  if (e.name === "AbortError") {
    // <-- timeout
  } else if (e.name === "TimeoutError") {
    // <-- manual abort
  } else {
    // <-- some other error
  }
}
```

> [!INFO] See
> [AbortController](abort-controller.md)
