---
created: 2022.08.14_08:11:02
updated: 2023.07.25_06:34:42
---

#note

# Software configurability

When designing a system it's designed in a way to have some values configurable, which causes the system to be more and more complex. Avoid a situation when probability of changing that value goes down over time, but complexity caused by this decision grows.

```chart
type: line
labels: [Monday,Tuesday,Wednesday,Thursday,Friday]
series:
    - title: Probability of change
      data: [5,1.5,1.1,1,1]
    - title: Caused complexity
      data: [1,1.2,1.7,3,5]
```