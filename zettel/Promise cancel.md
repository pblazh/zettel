---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task, javascript]
---

# Promise cancel

Cancel a running [promise](promise.md)

## Solution

Use abort controller. That is also possible to use `Promise.race`, but that way cancelled promise stays in ram.

```javaScript
const runner = (job) => {
  const controller = new AbortController()
  return [
      () => job(controller.signal), 
      controller.abort.bind(controller),
  ]
}

const job = (signal) =>
  new Promise((resolve, reject) => {

    if (signal.aborted) {
      reject(signal.reason);
    }

    // Do real job
    const interval = setTimeout(resolve, 1000000, 'eventually')

    signal.addEventListener('abort', (event) => {
      clearTimeout(interval)
      reject(event)
    })
  })

const [run, cancel] = runner(job)

run()
  .then((m) => console.log('completed', m))
  .catch((m) => console.error('cancelled', m))

cancel()
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
> [JavaScript](JavaScript.md)
