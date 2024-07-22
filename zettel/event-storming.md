---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:28
tags: [note]
---

# Event storming

A technique used in [ddd](ddd.md) for initial design of a project.

It's kind of a meeting with developers and domain experts where while processing concrete busines scenarios invented in this order

- Domain Events
- Commands causing the changes which produce those events
- Roles of Actors which can run those commands
- Processes which are started by those commands
- [aggregate](aggregate.md)s
- [entity](entity.md)s
- Combine [aggregate](aggregate.md)s into models

> [! IMPORTANT ]
> Notice that entities are considered last opposite to the popular practice of starting by constructing a UML diagram of entities. Business processes comes first as they existed in reality even before design process started.
