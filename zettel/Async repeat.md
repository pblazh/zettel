---
aliases: 
created: 2024.06.28 03:43
updated: 2024.07.17 07:37
progress: TODO
tags: [coding-task, snippet, programming, typescript, javascript]
---

# Async repeat

Repeat promise `n` times.

## Solution

```typeScript

export const repeatTimesAsync =
  (times: number) =>
  <T extends any>(run: () => Promise<T>): Promise<T> =>
    new Array(times - 1).fill(null).reduce(acc => acc.then(run), run())

```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
> [Snippets](Snippets.md)
