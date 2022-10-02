---
created: 2022.09.01
---
#note #system-design #DDD 

# Transactional transparency

It is a rule that no transaction could leave an [[Aggregate]] in an inconsistent state.

Transaction here is not necessarily a database transaction, it could be an event handling or whatever.
