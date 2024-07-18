---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS]
---

# P vs NP

In CS is the thing about tasks which could be divided on two categories

- **P** - *polynomial time* (could be solved fast)
- **NP** - *nondeterministic polynomial time* (could be checked fast)

All the **P** problems are also **NP** problems so `$ P in NP $`

So **P vs NP** question is "Are also all the **nP** problems are **P** problems". `$ P in NP -= NP in P $`. In other words if there is a way to fast check a result of a problem, does it mean that a fast solution for that problem necessary exists.

In some way **P** problem is [Big O](Big%20O.md) `$ O(n) $` and **NP** is `$ O(n ^ 2) $`

> [!INFO] See
> [NP complete](NP%20complete)
