---
aliases: 
created: 2024.06.29 05:59
updated: 2024.08.07 03:49
tags:
  - note
  - job-interview
  - programming
review: 3 weeks
---

# Why is [middleware](middleware-pattern.md) an anti-pattern? And how to write without it?

- Could cause [Tight coupling](Tight%20coupling) as one part of application depends on how work other part
- Leaking layers of abstraction, as value added to the `request` is visible in unrelated parts of application
- Deteriorate error handling as next middleware knows nothing about previous middlewares.
- Obscurity. It's difficult to figure out how those layers of middlewares work together
- Middlewares have performance issues. `request` is constantly mutated. Usually middleware only add it's own information and do not remove it

Alternatives for the middleware pattern is

- [Dependency injection](dependency-injection.md)
- [Monad](Monad)s and Pipelines
- [Aspect-oriented programming](Aspect-oriented%20programming)

> [!INFO] See
> [Technical interview questions](technical-interview-questions.md)
