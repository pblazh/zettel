---
aliases:
  - Promise.all
created: 2024.01.12 12:11
updated: 2024.08.16 10:20
progress: DONE
tags:
  - coding-task
  - javascript
---
---

created: 2024.07.22 22:29

updated: 2024.07.22 22:29

tags:

  - note
---

# Promise.all

> [!INFO] See

# Promise.all

Implement a promise `all` method.

## Solution

```javascript

const all = (promises) => {
  let pending = promises.length;
  let resolve = () => {};
  let reject = () => {};

  const results = new Array(pending);

  const maybeResolve = () => {
    if (!pending) resolve(results);
  };

  const total = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  promises.forEach((p, i) =>
    p
      .then((result) => {
        pending--;
        results[i] = result;
        maybeResolve();
      })
      .catch(reject)
  );

  maybeResolve();
  return total;
};

const res1 = new Promise((res) => setTimeout(() => res(1), 1000));
const res2 = new Promise((res) => setTimeout(() => res(2), 2000));
const res3 = new Promise((res) => setTimeout(() => res(3), 3000));

all([res1, res3, res2]).then(console.log).catch(console.error);

```

> [!INFO] See
> [coding-tasks](coding-tasks.md)
