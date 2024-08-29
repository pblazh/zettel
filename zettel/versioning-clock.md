---
aliases:
  - Lamport clock
  - Vector clock
created: 2023.10.09 11:50
updated: 2024.08.29 09:04
tags:
  - note
  - system-design
  - system-design-bit
---

# Versioning clock

A technique used to detect order of events in a distributed system.

Each service has logical clock which is just a counter.

- Whenever some some event occur counter is incremented.
- Whenever some event is being sent, service increments the clock and sends its value alongside the event payload
- Whenever a service receive an event it updates its clock to `MAX(received, own ) + 1`

On top of that each event has number of a service it occurred

This way event A happened before event B if `a.clock < b.clock || (a.clock == b.clock && a.service < b.service)`

Downside is that you can not distinguish if A happened before B or they were concurrent.

## Vector Versioning clock

The approach is technique to know an exact order of events.

In this method, each service maintains a vector of logical clocks, with each element corresponding to a different service in the system.

When an event is received from another service, the receiving service updates the corresponding element in its vector clock to reflect the maximum of its own logical clock value and the received logical clock value, plus one.

The order of events can then be determined by comparing the vector clocks element-wise, ensuring a precise ordering of events across different services.

```mermaid
sequenceDiagram

participant Service A
participant Service B
participant Service C

Note over Service C:[0, 0, 1]
Note over Service C:[0, 0, 2]
Note over Service C:[0, 0, 3]
Note over Service A:[1, 0, 0]
Service A->>Service B: [2, 0, 0], X

Note over Service B:[2, 1, 0]

Note over Service B:[2, 2, 0]
Service B->>Service C: [2, 2, 0], Y

Note over Service C:[2, 2, 4]
```

This way

- `A == B` if `A[i] = B[i] for all i
- `A <= B` if `A[i] <= B[i] for all i and A != B
So:
- `A --> B` if `A[i] <= B[i] for all i and A != B
- `A || B` if `A <= B and B <= A

> [!INFO] See
> [[Casual order]]
> [System design](system-design.md)
> [Programming](programming.md)
> <https://www.youtube.com/watch?v=x-D8iFU1d-o>
