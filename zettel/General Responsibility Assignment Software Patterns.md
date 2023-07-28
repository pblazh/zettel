---
created: 2023.06.28_05:09:52
updated: 2023.07.25_06:31:12
---

---
created: 2023.06.28
---

#note #CS #system-design

# General Responsibility Assignment Software Patterns

Also known as GRASP.  Is a set of patterns from the [[Applying UML and Patterns]] book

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
  In case of impossibility of Low coupling and high cohesion should create a separate [[Domain service]]
- Protected Variations
  There has to be defined places with high and low probability of changes and risk of changes
