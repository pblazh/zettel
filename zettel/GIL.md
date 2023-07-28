---
created: 2023.06.27_09:14:20
updated: 2023.07.23_10:46:52
---
#note #programming #python

# GIL

Each thread has it's own variable links counter for [[garbage collector]] but shared memory. To prevent garbage collecting variables still used in the other thread counter has to be shared which is complicated.

Global world freeze. At the safe point a thread could be frozen to run a [[garbage collector]]. If there are many threads you can freeze one and wait for a safe point in the another which might never happen and cause a [[dead lock]] 

> [!INFO] See
> [[Programming]]