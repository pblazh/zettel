---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.19 08:14
read: true
current: false
page: 692
pages: 692
rate: ++++
author: Eric Freeman, Elisabeth Robson, Bert Bates, Kathy Sierra
published: 2004.10.01
ISBN: 9780596007126
tags:
  - book
---

# Head First Design Patterns

> Author: [Eric Freeman](Freeman%20Eric.md), [Elisabeth Robson](Robson%20Elisabeth.md), [Bert Bates](Bates%20Bert.md), [Kathy Sierra](Sierra%20Kathy.md)

> [!INFO] See
> [Reading list](Reading%20list.md)
> [Freeman Eric](Freeman%20Eric.md)
> [Robson Elisabeth](Robson%20Elisabeth.md)
> [Bates Bert](Bates%20Bert.md)
> [Sierra Kathy](Sierra%20Kathy.md)

## Highlights

1. Baking with OO Goodness: The Factory Pattern
2024-07-11 22:59  |  Page No.: 304
Right, you start at the top and follow things down to the concrete classes. But, as you’ve seen, you don’t want your pizza store to know about the concrete pizza types, because then it’ll be dependent on all those concrete classes!

---
1. Encapsulating Invocation: The Command Pattern
2024-07-14 10:31  |  Page No.: 413
The NoCommand object is an example of a null object. A null object is useful when you don’t have a meaningful object to return, and yet you want to remove theresponsibility for handling null from the client.

---
1. Being Adaptive: The Adapter and Facade Patterns
2024-07-14 22:17  |  Page No.: 471
We’re going to look at a pattern now that alters an interface, but fora different reason: to simplify the interface. It’s aptly named the Facade

---

2024-07-14 23:59  |  Page No.: 492

An adapter wraps an object to change its interface, a decorator wrapsan object to add new behaviors and responsibilities, and a facade “wraps”a set of objects to simplify.

---
1. Encapsulating Algorithms: The Template Method Pattern
2024-07-15 08:17  |  Page No.: 510
The Template Method defines the steps of an algorithm and allows subclasses to provide the implementation for one or more steps.

---

2024-07-15 08:18  |  Page No.: 512

The Template Method Pattern defines the skeleton of an algorithm in a method, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps of an algorithm without changing the algorithm’s structure.

---

2024-07-15 08:19  |  Page No.: 515

A hook is a method that is declared in the abstract class, but only given an empty or default implementation. This gives subclasses the ability to “hook into” the algorithm at various points, if they wish; a subclass is also free to ignore the hook.

---
1. The State of Things: The State Pattern
2024-07-17 07:05  |  Page No.: 675
The State Pattern allows an object to alter its behavior when its internal state changes. The object will appear to change its class.

---
1. Controlling Object Access: The Proxy Pattern
2024-07-17 23:09  |  Page No.: 741
The Proxy Pattern provides a surrogate or placeholder for another object to control access to it.

---

2024-07-17 23:11  |  Page No.: 745

The Virtual Proxy acts as a representative for an object that may beexpensive to create. The Virtual Proxy often defers the creation of the object until it is needed; the Virtual Proxy also acts as a surrogate for the object before and while it is being created.

---

2024-07-18 05:35  |  Page No.: 776

the remote, virtual, and protection proxies,

---
1. Patterns of Patterns: Compound Patterns
2024-07-18 21:55  |  Page No.: 853
the controller implements behavior for the view. It is the smarts that translates the actions from the view to actions on the model. The model takes those actions and implements the application logic to decide what to do in response to those actions.

---
1. Patterns in the Real World: Better Living with Patterns
2024-07-18 22:28  |  Page No.: 888
like how the State and Strategy Patterns differ?

---
