---
created: 2022.09.13_11:02:15
updated: 2023.07.25_06:37:16
---

#note #system-design #DDD

# Transactional transparency

In [[DDD]] it is a rule that no transaction could leave an [[Aggregate]] in an inconsistent state.

Transaction here is not necessarily a database transaction, it could be an event handling or whatever.
