---
created: 2022.09.10_09:39:21
updated: 2023.07.26_11:30:38
---

#note #CS #system-design #messaging

# Pub/Sub

One source of truth is applicable to the pub/sub pattern as well. There has to be no more than `one` `logical` publisher.

### DON'Ts

- Do not use commands as events. Never publish events like `saveCustomer`. An event is something what happened but not necessarily consumed where a command is telling somebody to do something.
- Do not construct messages in a way that you need to look into a payload inside to decide where to route that message
  See [[Event enriching]]

### DO's

- Publish event what something already happened in the `past`.
- Think about the period of validity of published data. If event is `<PriceUpdated price=10>`  would this price be valid for ever?


> [!INFO] See
> [[Software patterns]]