---
created: 2023.08.17_16:13:42
updated: 2023.08.17_16:13:42
progress: TODO
---
#coding-task 

# Promise cancel
Cancel a running promise

#### Solution:
Solution description

```javaScript
const runPromise = (job) => {
  let canceler

  return [
    () =>
      Promise.race([
        job(),
        new Promise((_, reject) => {
          canceler = reject
        }),
      ]),
    (message) => canceler(message),
  ]
}

const job = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1000, 'eventually')
  })

const [run, cancel] = runPromise(job)

run()
  .then((m) => console.log('completed', m))
  .catch((m) => console.error('cancelled', m))

cancel('manually')

```

> [!INFO] See
> [[Coding tasks]]