---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.21 08:21
tags:
  - note
  - job-interview
  - javascript
review: 1 week
---

# Solve the [micro-task](micro-task.md) and [macro-task](macro-task.md) order question

## Task

```javaScript
console.log(1); 
setTimeout(() => console.log(2));
Promise.reject(3).catch(console.log);
new Promise(resolve => setTimeout(resolve)).then(() => console.log(4));
Promise.resolve(5).then(console.log);
console.log(6);
setTimeout(() => console.log(7),0);
```

### Solution

| output | instruction    |micro tasks| macro tasks |
|------- | ---------------|-----------|-------------|
| **1**  | console.log(1) |           |             |
|        | setTimeout     |           | 2           |
|        | .reject(3)     | 3         | 2           |
|        | setTimeout     | 3         | 2,4         |
|        | .resolve(5)    | 3,5       | 2,4         |
| **6**  | console.log(6) | 3,5       | 2,4         |
|        | setTimeout     | 3,5       | 2,4,7       |
| **3**  | (3).catch.     | 5         | 2,4,7       |
| **5**  | (5).then.      |           | 2,4,7       |
| **2**  | console.log(2) |           | 4,7         |
|        | resolve)).then | 4         | 7           |
| **4**  | console.log(4) |           | 7           |
| **7**  | console.log(7) |           |             |

## Task

```javascript
const myPromise = (delay) => new Promise((res, rej) => { setTimeout(res, delay) })
setTimeout(() => console.log('t1'), 1000);
myPromise(1000).then(res => console.log('p1'));
setTimeout(() => console.log('t2'), 100);
myPromise(2000).then(res => console.log('p2')); 
setTimeout(() => console.log('t3'), 2000);
myPromise(1000).then(res => console.log('p3'));
setTimeout(() => console.log('t4'), 1000);
myPromise(5000).then(res => console.log('p4'));
```

### Solution

| output | instruction       |micro tasks| macro tasks             |
|------- | ------------------|-----------|-------------------------|
|        | myPromise =       |           |                         |
|        | setTimeout        |           | t1                      |
|        | myPromise         |           | t1,p1                   |
|        | setTimeout        |           | t1,p1,t2                |
|        | myPromise         |           | t1,p1,t2,p2             |
|        | setTimeout        |           | t1,p1,t2,p2,t3          |
|        | myPromise         |           | t1,p1,t2,p2,t3,p3       |
|        | setTimeout        |           | t1,p1,t2,p2,t3,p3,t4    |
|        | myPromise         |           | t1,p1,t2,p2,t3,p3,t4,p4 |
| **t2** | console.log('t2') |           | t1,p1,p2,t3,p3,t4,p4    |
| **t1** | console.log('t1') |           | p1,p2,t3,p3,t4,p4       |
|        | .then(res.        | p1        | p2,t3,p3,t4,p4          |
| **p1** | console.log('p1') |           | p2,t3,p3,t4,p4          |
|        | .then(res.        | p3        | p2,t3,t4,p4             |
| **p3** | console.log('p3') |           | p2,t3,t4,p4             |
| **t4** | console.log('t4') |           | p2,t3,p4                |
|        | .then(res.        | p2        | t3,p4                   |
| **p2** | console.log('p2') |           | t3,p4                   |
| **t3** | console.log('t3') |           | p4                      |
|        | .then(res.        | p4        |                         |
| **p4** | console.log('p4') |           |                         |

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [Задачи на собеседованиях. Event loop](Задачи%20на%20собеседованиях.%20Event%20loop)
