---
created: 2023.07.19_09:19:10
updated: 2023.07.25_06:37:12
---

#note #system-design

# Tier base rate limiting

An [[Algorithm]] often used in [[Rate limiter]] when restrictions a made in layers and a user can for example do:

- 1 request per second
- but if it is no more than 10 requests per minute
- and if it is no more than 60 requests in a hour