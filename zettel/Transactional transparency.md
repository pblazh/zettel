---
aliases: 
created: 2023.11.12 09:16
updated: 2024.07.17 07:37
tags: [note, system-design, DDD]
---

# Transactional transparency

In [ddd](ddd.md) it is a rule that no transaction could leave an [aggregate](aggregate.md) in an inconsistent state.

Transaction here is not necessarily a database transaction, it could be an event handling or whatever.
