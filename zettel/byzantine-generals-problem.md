---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.21 09:33
tags: [note, CS]
---

# Byzantine Generals Problem

A classical problem presented within the field of distributed systems is the Byzantine Generals Problem. In it, we observe two allied armies positioned on either side of a valley. Within the valley is a fortified city. Each army has a general with one acting as commander. Both armies must attack at the same time or face defeat by the city’s defenders.

## Idea

In addition to sending a message, wait for a confirmation.

## First scenario

1. A sends a message
2. The message got lost
3. An attack can not be performed

## Second scenario

1. A sends a message
2. B receives it and send a confirmation
3. The confirmation message got lost
4. B attacks, but A didn't

## Third scenario

1. A sends a message
2. B receives it and send a confirmation
3. A receives it and send a confirmation
4. The confirmation message got lost
5. A attacks, but B didn't

## Outcome

It leads that of three delivery guaranties:

- [At least once delivery](At%20least%20once%20delivery)
- [Topmost once delivery](Topmost%20once%20delivery)
- [Exactly once delivery](Exactly%20once%20delivery)

[Exactly once delivery](Exactly%20once%20delivery) is not possible for [distributed systems](Distributed%20system)
