---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, system-design-bit]
---

# Circuit Breaker pattern

The **circuit breaker** is an additional mechanism to handle repeating errors and prevent a system from the [Errors flood](Errors%20flood.md)

It is basically a [State machine](State%20machine.md) which has three states: **open**, **close** and **half open**. It keeps the state of health an underlying service.

If client tries to do an operation on a service and **circuit breaker** is **closed**, the operation is permitted.

If **breaker** is **open**, instead of passing control to the service it returns an error to the client immediately.

The **half open** states passes some operation to the service to check its health.

```mermaid
stateDiagram-v2
direction LR

* --> close
close --> open: error
open --> halfOpen: timeout
halfOpen --> open: error
halfOpen --> close: success

```

So this way **circuit breaker** prevent overload of the underlied service.

```mermaid
sequenceDiagram

participant Client
participant CircuitBreaker
participant Service

note over CircuitBreaker: Close

Client -->> CircuitBreaker: Request
CircuitBreaker -->> Service: Request
Service ->> CircuitBreaker: Responce
CircuitBreaker ->> Client: Responce


Client -->> CircuitBreaker: Request
CircuitBreaker -->> Service: Request
Service -x CircuitBreaker: Error
note over CircuitBreaker: Open

CircuitBreaker -x Client: Error

Client -->> CircuitBreaker: Request
CircuitBreaker -x Client: Error
Client -->> CircuitBreaker: Request
CircuitBreaker -x Client: Error


note over CircuitBreaker: Half Open (timeout)
Client -->> CircuitBreaker: Request
CircuitBreaker -->> Service: Request
Service ->> CircuitBreaker: Responce
note over CircuitBreaker: Close

CircuitBreaker ->> Client: Response

```

> [!INFO] See
> [System Design](System%20Design.md)
> [software-patterns](software-patterns.md)
