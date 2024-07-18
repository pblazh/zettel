---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# General Responsibility Assignment Software Patterns

Also known as GRASP. Is a set of patterns from the [Applying UML and Patterns](Applying%20UML%20and%20Patterns.md) book

- Information expert
 figure out components with enough information
- Creator
 figure out components which should end could create things
- Controller
  Root of a domain, aka main aggregate
- Low coupling
- High cohesion
- Indirection
  mediator pattern
- Pure fabrication
  In case of impossibility of Low coupling and high cohesion should create a separate [Domain service](Domain%20service.md)
- Protected Variations
  There has to be defined places with high and low probability of changes and risk of changes
