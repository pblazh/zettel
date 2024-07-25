---
created: 2023.07.28 08:32
updated: 2024.07.25 11:12
aliases:
  - Pub/Sub
tags:
  - note
  - CS
  - system-design
  - messaging
  - pattern
---

# Pub/Sub

One source of truth is applicable to the pub/sub pattern as well. There has to be no more than `one` `logical` publisher.

## DON'Ts

- Do not use commands as events. Never publish events like `saveCustomer`. An event is something what happened but not necessarily consumed where a command is telling somebody to do something.
- Do not construct messages in a way that you need to look into a payload inside to decide where to route that message
  See [event-enriching](event-enriching.md)

## DO's

- Publish event what something already happened in the `past`.
- Think about the period of validity of published data. If event is `<PriceUpdated price=10>` would this price be valid for ever?


> [!INFO] See
> [Software Patterns](software-patterns.md)
