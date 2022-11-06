---
created: 2022.11.06
progress: DONE
---
#coding-task 

# Promise retrier
Create a function witch tries to run an executer a number of times or until is successful

#### Await solution:
```javascript
const fetcher = tries => 
    () =>
      Math.max(0, --tries) 
      ? Promise.reject(`Err: ${tries}`) 
      : Promise.resolve('Success')

const autoFetcher = async (tries, executor) => {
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

autoFetcher(2, fetcher(3)).then(console.log).catch(console.error)
console.log('Done')
```

#### Promise solution:
```javascript
const fetcher = (tries) => () =>
  Math.max(0, --tries)
    ? Promise.reject(`Err: ${tries}`)
    : Promise.resolve("Success");

const autoFetcher = async (tries, executor) =>
  tries > 1
    ? executor().catch(() => autoFetcher(--tries, executor))
    : executor();


autoFetcher(3, fetcher(3)).then(console.log).catch(console.error);
console.log("Done");
```