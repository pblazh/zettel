---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Message broker

A piece of software which enables applications systems and services communicate with each other using [Messaging](Messaging.md). They can based on [Point-to-Point](Point-to-Point) messaging or [pub-sub](pub-sub.md)

## Advantages

- can **redeliver**
- can **buffer**
- can [Fanout services](Fanout%20services.md)
- **indirection**

## Disadvantages

- it is **asynchronous**
- **one way** only

## Ready made solutions

- [RabbitMQ](RabbitMQ.md)
- [Kafka](Kafka)
- [Amazon SQS](Amazon%20SQS)
> [!INFO] See
> [System Design](System%20Design.md)
> [Byzantine Generals Problem](Byzantine%20Generals%20Problem.md)
