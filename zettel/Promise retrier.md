---
created: 2022.11.06
progress: DONE
---
#coding-task #JS

# Promise retrier
Create a function witch tries to run an executer a number of times or until is successful

#### Await solution:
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

#### Promise solution:
```javascript
const fetcher = (tries) => () =>
  Math.max(0, --tries)
    ? Promise.reject(`Err: ${tries}`)
    : Promise.resolve("Success");

const autoRetry = async (tries, executor) =>
  tries > 1
    ? executor().catch(() => autoFetcher(--tries, executor))
    : executor();


autoRetry(3, fetcher(3))
    .then(console.log)
    .catch(console.error);
```