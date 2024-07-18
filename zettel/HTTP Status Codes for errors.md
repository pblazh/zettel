---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, programming, network]
---

# HTTP Status Codes for errors

If you request `GET /api/resource/01` and API resource url is valid, but resource does not exist -- you might return **200** [HTTP Status Code](HTTP%20Status%20Codes.md) with body `{"error": "something"}`

- In this case you might have problems with cached errors
- It is much more difficult to health check all the messages


> [!INFO] See
> [Programming](Programming.md)
