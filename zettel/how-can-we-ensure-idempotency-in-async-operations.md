---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.21 08:22
tags:
  - note
  - job-interview
  - javascript
review: 3 days
---

# What is idempotence? How can we ensure idempotence in async operations in JS and when do we need it?

[idempotence](idempotence.md) refers to the property where an operation can be applied multiple times without changing the result beyond the initial application.

It can be ensured by utilising:

- pure functions
- synchronisation mechanisms like [Versioning clock](Versioning%20clock.md).
- [Saga pattern](Saga%20pattern.md)


> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
