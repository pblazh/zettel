---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, programming, python]
---

# GIL

Each thread has it's own variable links counter for [garbage collector](garbage%20collector) but shared memory. To prevent garbage collecting variables still used in the other thread counter has to be shared which is complicated.

Global world freeze. At the safe point a thread could be frozen to run a [garbage collector](garbage%20collector). If there are many threads you can freeze one and wait for a safe point in the another which might never happen and cause a [dead lock](dead%20lock)

> [!INFO] See
> [Programming](Programming.md)
