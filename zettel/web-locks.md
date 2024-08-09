---
created: 2024.08.01 11:11
updated: 2024.08.07 09:07
review: 2 weeks
aliases:
  - Web Locks
tags:
  - note
  - job-interview
  - javascript
---

# Why do we need locks API, such as Web Locks?

Locks APIs help manage concurrent access to shared resources, ensuring data integrity and preventing race conditions.

```javaScript
await navigator.locks.request("my_resource", async (lock) => {
  // The lock has been acquired.
  await do_something();
  await do_something_else();
  // Now the lock will be released.
});

// Do something when lock was realeased
```

While a lock is held, requests for the same lock from this execution context, or from other tabs/workers, will be queued. The first queued request will be granted only when the lock is released.

## Options

```javaScript

const controller = new AbortController();.
setTimeout(() => controller.abort(), 200);

navigator.locks.request("my_resource", {
 mode: "exclusive", // or shared
 ifAvailable: true, // if lock is not availabe call callback with null
 steal: false,
 signal: controller.signal
}, async (lock) => {
  await do_something();
});
```
> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
