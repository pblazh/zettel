---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# RPC

Remote Procedure Call

## Problems

- network call and a local call they are different by their nature. Network is slow, it might fail, it can not return a pointer
- parameters might be need to be encoded differently (client and server might use different technologies, ie int in Java and number in [javascript](javascript.md).

> [!INFO] See
> [System Design](System%20Design.md)
