---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Code coupling

Coupling is a measurement of dependencies

>[!INFO] Afferent coupling (incoming)
> Means incoming coupling, who depends on you

>[!INFO] Efferent coupling
> Means outgoing coupling, who you depend on

| Module | Afferent | Efferent |
| ------ | -------- | -------- |
| A      | 5        | 0        |
| B      | 0        | 5        |
| C      | 2        | 2        |
| D      | 0        | 0        |

## A

Utility module. Some low level functionality. Has to be as generic as possible.

`The more dependencies` it has the more useful it is, and it was more correct decision to extract it.

`No matter` how many such modules in a system.

`Dangerous to change`, as you could break others.

# B

Integration module. Its only purpose is to connect things. It might be a presentation layer.

`The more dependencies` are here the worse, there are more reasons for you to break.

`The fewer` such modules in a system the better.

`Safe to change`, as nobody depends on you you can break nobody.

## C

Suspicious module. It could be intermediate integration module, which takes smaller parts and create a facade for further usage. It might be a service layer, but most likely it means that it's a tightly coupled crap.

`Extremely dangerous to change.`

## D

Loosely coupled but most likely useless

# Measure coupling

```mermaid
classDiagram
    Class_A --> Class_B
    Class_A --> Class_B
    Class_A --> Class_B
    Class_A --> Class_B
    Class_A --> Class_B
    Class_A <|-- Class_B

```

Imaging a situation when `A` is calling 5 methods of `B`

It means that `A` efferent coupling is 5 as `B` violates the single responsibility principle 5 times, `A` depends on 5 different things.

However it means that `B` afferent coupling is still 1. As if `B` changes it'll break one module `A` which depends on it.

> [!INFO] See
> [Platform coupling](Platform%20coupling.md)
> [Temporal coupling](Temporal%20coupling.md)
> [Spatial coupling](Spatial%20coupling.md)
> [System Design](System%20Design.md)
