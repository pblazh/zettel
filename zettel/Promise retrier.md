---
aliases: 
created: 2023.08.25 08:54
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, javascript]
---

# Promise retrier

Create a function witch tries to run an executer a number of times or until is successful using [Promise](Promise.md)

## Await solution

```javascript
const fetcher = tries => 
    () =>
      Math.max(0, --tries) 
      ? Promise.reject(`Err: ${tries}`) 
      : Promise.resolve('Success')

const autoRetry = async (tries, executor) => {
  while (tries) {
    try {
      return await executor()
    } catch (e) {
      tries--
      if (!tries) {
        return e
      }
    }
  }
}

autoRetry(2, fetcher(3))
    .then(console.log)
    .catch(console.error)
```

## Promise solution

```javascript
const fetcher = (tries) => () =>
  Math.max(0, --tries)
    ? Promise.reject(`Err: ${tries}`)
    : Promise.resolve("Success");

const autoRetry = (tries, executor) =>
  tries > 1
    ? executor().catch(() => autoRetry(--tries, executor))
    : executor();


autoRetry(3, fetcher(3))
    .then(console.log)
    .catch(console.error);
```

# Typescript with a retry builder

```typescript
const fetcher = (tries: number) => () =>
  Math.max(0, --tries)
    ? Promise.reject(`Err: ${tries}`)
    : Promise.resolve("Success");

const retry = <T extends any[], Q>(
  triesLeft: number,
  executor: (...args: T) => Promise<Q>,
  args: T
): Promise<Q> =>
  triesLeft > 1
    ? executor(...args).catch(() => retry(--triesLeft, executor, args))
    : executor(...args);

const autoRetry =
  <T extends any[], Q>(tries: number, executor: (...args: T) => Promise<Q>) =>
  (...args: T) =>
    retry(tries, executor, args);

const tripleFetch = autoRetry(3, fetcher(5));
tripleFetch().then(console.log).catch(console.error);

```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
> [JavaScript](JavaScript.md)
