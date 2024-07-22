---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.21 08:18
tags:
  - note
  - job-interview
  - javascript
  - programming
  - hint
  - nodejs
  - tools
review: 2 weeks
---

# What API does it implement `nodejs/undici`?

HTTP/1.1 client API providing a high-performance HTTP client API for Node.js

Example of usage:

```javaScript
import { request } from 'undici'

const {
  statusCode,
  headers,
  trailers,
  body
} = await request('http://localhost:3000/foo')

console.log('response received', statusCode)
console.log('headers', headers)
console.log('data', await body.json())
console.log('trailers', trailers)
```

## Fetch API

```javaScript
import { fetch, Agent } from 'undici'

const res = await fetch('https://example.com', {
  // Mocks are also supported
  dispatcher: new Agent({
    keepAliveTimeout: 10,
    keepAliveMaxTimeout: 10
  })
})
const json = await res.json()
console.log(json)
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
> [hints](hints.md)
