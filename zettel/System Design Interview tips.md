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

Instead of jumping immediately into designing plan the process itself. Like: I have to plan client part for a buyer, client part for a seller, API, [[Database]] etc.

Write it down to **not forget** about some important part later.

## Estimate

- Is it **possible** to make that thing. For example: You're planing to store cache in [[RAM]], calculate if you data can fit it.
- Is it **worth** it. Your planing to do [[Database sharding]]. Calculate if you can not put everything on one computer first.
- **Simplify** Use international system 1000 bytes = 1 kB. Round up all the values, ie:
	- Item profile --> 1kB
	- Thumbnail --> 1mB
	- …
- Remember about [[Order of magnitude]] of [[Latency of computer operations]]

## Talk

- Think not only how to design but how to **deliver information** to the interviewer
- Articulate what **decision** you made about every topic and why you made it.
- **Confirm** with interviewer if you a going in a right direction.

## Draw and write

Draw **professionally**, make it **easy to understand**

- [[BPMN]]
- [[UML]]

Always have a notebook to write things down

> [!INFO] See
> [[System Design]]
> [[board/System Design Interview|System Design Interview board]]
