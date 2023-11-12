---
created: 2023.07.24_06:49:58
updated: 2023.07.29_07:47:57
---

#note #system-design

# RPC

Remote Procedure Call

## Problems

- network call and a local call they are different by their nature. Network is slow, it might fail, it can not return a pointer
- parameters might be need to be encoded differently (client and server might use different technologies, ie int in Java and number in [[javascript]].

> [!INFO] See
> [[System Design]]