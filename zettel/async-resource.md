---
created: 2024.07.24 05:25
updated: 2024.07.25 10:00
aliases: ["Async Resource"]
tags:
  - note
---

# AsyncResource in Node.js

The class `AsyncResource` is designed to be extended by the embedder's async resources. Using this, users can easily trigger the lifetime events of their own resources.

```javaScript
class DBQuery extends AsyncResource {
  constructor(db) {
    super('DBQuery');
    this.db = db;
  }

  getInfo(query, callback) {
    this.db.get(query, (err, data) => {
      // run callback in a scope of an async resource
      // callbac, this, ... callback args
      this.runInAsyncScope(callback, null, err, data);
    });
  }

  close() {
    this.db = null;
    this.emitDestroy();
  }
} 
```

> [!INFO] See
> [AsyncLocalStorage](async-local-storage.md)
