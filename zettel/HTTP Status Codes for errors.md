---
created: 2023.08.04_04:59:19
updated: 2023.08.04_05:18:50
---

#note #programming #network

# HTTP Status Codes for errors

If you request `GET /api/resource/01` and API resource url is valid, but resource does not exist -- you might return **200** [[HTTP Status Codes|HTTP Status Code]] with body `{"error": "something"}`

- In this case you might have problems with cached errors
- It is much more difficult to health check all the messages


> [!INFO] See
> [[Programming]]