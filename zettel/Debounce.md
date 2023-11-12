---
created: 2023.07.23_07:24:57
updated: 2023.08.17_05:43:52
progress: DONE
---

#coding-task #programming #javascript #snippet

# Debounce

Write a debounce function in JS

#### Solution:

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
> [[Coding tasks]]
> [[JavaScript]]
