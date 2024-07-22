---
aliases: 
created: 2023.11.12 05:34
updated: 2024.07.22 10:30
tags: [note, programming, javascript, snippet]
---
---

created: 2024.07.22 22:30

updated: 2024.07.22 22:30

tags:

  - note
---

# Promise.withResolvers

> [!INFO] See

# Promise.withResolvers

The [javascript](javascript.md) proposal (currently at stage III) which solves the necessity of creating a [promise](promise.md) without immediate running a side effect inside.

```TypeScript
export interface Deferred<T> {
    resolve: (value: T | PromiseLike<T>) => void;
    reject: (reason: unknown) => void;
    promise: Promise<T>;
}

export function defer<T = void>(): Deferred<T> {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason: unknown) => void;
    const promise = new Promise<T>((_resolve, _reject) => {
        resolve = _resolve;
        reject = _reject;
    });
    return { resolve, reject, promise };
}

```

The proposal is to have:

```JavaScript
const { promise, resolve, reject } = Promise.withResolvers();
```



> [!INFO] See
> [programming](programming.md)
