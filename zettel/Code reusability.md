---
created: 2022.08.14_08:05:29
updated: 2023.07.25_06:29:46
---

#note #CS #system-design #thought

# Code reusability

The more reusable code --> it's used in more places --> more dependencies --> most likely something will break because some dependencies changed.

This way **DRY** contradicts Single Responsibility principle.

### Example:

Consider the situation when some business logic rule repeated at a few files.  The main fear is not a repetition per se, but a possibility in case of changes to forget one file.

One solution is to implement it once and have an import it with all the disadvantages of it.

### Alternative:

Another solution is to use Issue tracker and properly formed PRs.

> [!INFO] See
> [[DRY vs WET]]