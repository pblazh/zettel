---
aliases: 
created: 2023.11.12 09:12
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task, programming, javascript, snippet]
---

# Write a debounce function

Write a debounce function in JS

## Solution

Solution description

```javaScript
async function run() {
  function debounce(fn, gap) {
    let last = 0
    let interval

    return (…args) => {
      const now = Date.now()
      const diff = now - last

      if (diff > gap) {
        fn(…args)
      }

      last = now

      clearTimeout(interval)
      interval = setTimeout(() => {
        fn(…args)
      }, gap - diff)
    }
  }


  const debounced = debounce((m) => console.log('run', m), 100)
  debounced(1)
  debounced(2)
  debounced(3)
  debounced(4)

  await new Promise((res) => setTimeout(res, 1000))

  debounced(5)
  debounced(6)
}

run()

// 1 4 5 6
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
> [JavaScript](JavaScript.md)
> [Write a throttle function](Write%20a%20throttle%20function.md)
