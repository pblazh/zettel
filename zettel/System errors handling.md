---
created: 2022.08.22_03:11:04
updated: 2023.07.25_06:36:58
---

#note #CS #system-design

# System errors handling

Errors could be separated as `retriable` with a counter and `final` and put into a queue, this way an error handling worker could pick an error and retry it one more time.

> [!INFO] See
> [[System Design]]
> [[Programming]]