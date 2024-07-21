---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# Tier base rate limiting

An [algorithm](algorithm.md) often used in [Rate limiter](Rate%20limiter.md) when restrictions a made in layers and a user can for example do:

- 1 request per second
- but if it is no more than 10 requests per minute
- and if it is no more than 60 requests in a hour
