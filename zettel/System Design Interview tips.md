---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# System Design Interview tips

## Gather requirements

- The goal is to understand what **type** of system you're designing
- Show you **can** gather information
- **Eliminate** parts you don't need to design during the interview

## Plan

Instead of jumping immediately into designing plan the process itself. Like: I have to plan client part for a buyer, client part for a seller, API, [Database](Database.md) etc.

Write it down to **not forget** about some important part later.

## Estimate

- Is it **possible** to make that thing. For example: You're planing to store cache in [RAM](RAM), calculate if you data can fit it.
- Is it **worth** it. Your planing to do [Database sharding](Database%20sharding.md). Calculate if you can not put everything on one computer first.
- **Simplify** Use international system 1000 bytes = 1 kB. Round up all the values, ie:
	- Item profile --> 1kB
	- Thumbnail --> 1mB
	- …
- Remember about [Order of magnitude](Order%20of%20magnitude.md) of [Latency of computer operations](Latency%20of%20computer%20operations.md)

## Talk

- Think not only how to design but how to **deliver information** to the interviewer
- Articulate what **decision** you made about every topic and why you made it.
- **Confirm** with interviewer if you a going in a right direction.

## Draw and write

Draw **professionally**, make it **easy to understand**

- [BPMN](BPMN)
- [UML](UML)

Always have a notebook to write things down

> [!INFO] See
> [System Design](System%20Design.md)
> [System Design Interview board](board/System%20Design%20Interview.md)
