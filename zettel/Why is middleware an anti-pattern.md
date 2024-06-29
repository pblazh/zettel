---
created: 2024.06.29 05:59
updated: 2024.06.29 06:15
created_: 2024-06-29_{{time24}}
updated_: 2024-06-29_{{time24}}
---

#note #job-interview #programming

# Why is [[middleware]] an anti-pattern? And how to write without it?

- Could cause [[Tight coupling]] as one part of application depends on how work other part
- Leaking layers of abstraction, as value added to the `request` is visible in unrelated parts of application
- Deteriorate error handling as next middleware knows nothing about previous middlewares.
- Obscurity. It's difficult to figure out how those layers of middlewares work together
- Middlewares have performance issues. `request` is constantly mutated. Usually middleware only add it's own information and do not remove it

Alternatives for the middleware pattern is

- [[Dependency injection]]
- [[Monad]]s and Pipelines
- [[Aspect-oriented programming]]

> [!INFO] See
