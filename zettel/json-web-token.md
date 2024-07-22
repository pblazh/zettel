---
aliases: 
created: 2023.11.03 06:06
updated: 2024.07.22 12:38
tags: [note, programming, network, security]
---

# JSON Web Token

A way to securely pass small bits of information between services

It is a string `header.payload.signature` where three substrings joined by a dot.

Header is a JSON object like `{ "alg": "HS256", "typ": "JWT" }`

Body is a JSON object like `{ "email": "john@mail.com", "admin": true }`

```javaScript
const header = base64(JSON.stringify({ alg: "RSA", typ: "JWT" }))
const body = base64(JSON.stringify({ email: "john@mail.com", admin: true }))
const signature = rsa(`${header}.${body}`, 'secret key')

const jwt = `${header}.${body}.${signature}`
```


> [!INFO] See
> [RFC 7519](https://datatracker.ietf.org/doc/html/rfc7519)
> [programming](programming.md)
