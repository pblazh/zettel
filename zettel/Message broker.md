---
created: 2023.07.21_04:11:00
updated: 2023.07.29_11:26:15
---

#note #CS #system-design

# Message broker

A piece of software which enables applications systems and services communicate with each other using [[Messaging]]. They can based on [[Point-to-Point]] messaging or [[Pub-Sub]]

## Advantages

- can **redeliver**
- can **buffer**
- can [[Fanout services]]
- **indirection**

## Disadvantages

- it is **asynchronous**
- **one way** only

> [!INFO] See
> [[System Design]]
> [[Byzantine Generals Problem]]
