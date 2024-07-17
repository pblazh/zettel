---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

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

## Ready made solutions

- [[RabbitMQ]]
- [[Kafka]]
- [[Amazon SQS]]
> [!INFO] See
> [[System Design]]
> [[Byzantine Generals Problem]]
