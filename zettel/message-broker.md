---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 12:48
tags: [note, CS, system-design]
---

# Message broker

A piece of software which enables applications systems and services communicate with each other using [messaging](messaging.md). They can based on [Point-to-Point](Point-to-Point) messaging or [pub-sub](pub-sub.md)

## Advantages

- can **redeliver**
- can **buffer**
- can [fanout-services](fanout-services.md)
- **indirection**

## Disadvantages

- it is **asynchronous**
- **one way** only

## Ready made solutions

- [rabbitmq](rabbitmq.md)
- [Kafka](Kafka)
- [Amazon SQS](Amazon%20SQS)
> [!INFO] See
> [System Design](System%20Design.md)
> [byzantine-generals-problem](byzantine-generals-problem.md)
