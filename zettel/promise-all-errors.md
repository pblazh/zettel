---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.22 10:29
tags:
  - note
  - job-interview
  - javascript
review: 1 month
---

# How can we handle errors in `Promise.all`?

Best option is to replace with [promise-allsettled](promise-allsettled.md)

If now, then implement the same behaviour by yourself by wrapping each promise with a `.catch()` to ensure all promises are settled regardless of success or failure.

```javaScript

const wrap = p => p
    .then(value => ({ status: 'fulfilled', value }))
    .catch(reason => ({ status: 'rejected', reason }))

const p1 = Promise.resolve('yes')
const p2 = Promise.reject('no')
const p3 = Promise.resolve('yes')

Promise.all([wrap(p1), wrap(p2), wrap(p3)]).then(console.log)
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
