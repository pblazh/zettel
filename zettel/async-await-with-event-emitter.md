---
created: 2024.08.06 02:34
updated: 2024.08.06 02:39
review: 1 day
aliases: ["async-await-with-event-emitter"]
tags:
  - note
  - job-interview
---

# How can we use async/await with `EventEmitter`?

By wrapping the EventEmitter in a [[Promise]]

```javaScript
await new Promise((resolve, reject) => {
 emitter.on('error', reject); 
 emitter.on('end', resolve)
})
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
