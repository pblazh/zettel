---
aliases: 
created: 2024.01.12 02:41
updated: 2024.07.21 09:31
tags: [note, network]
---

# Basic authentication

1. Server response with status 401 (Unauthorised) and a header `WWW-Authenticate: Basic realm="some_realm"`
2. The client sends a request with the appropriate credentials encoded in the `Authorization` header. `Authorization: Basic base64("username:password")`

> [!WARNING]
> As password send in plain text always use [https](https.md)


> [!INFO] See
> [Programming](Programming.md)
> [RFC-7617](https://www.rfc-editor.org/rfc/rfc7617.html])
