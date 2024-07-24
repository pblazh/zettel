---
aliases: 
created: 2023.07.28 08:32
read: false
rate: +
authors:
  - Jeffrey Dean
  - Sanjay Ghemawat
pub_date: 2004.01.01
updated: 2024.07.24 09:35
tags:
  - article
---

# Map Reduce: Simplified Data Processing on Large Clusters

> Author: Jeffrey Dean, Sanjay Ghemawat

![](mapreduce.pdf)

## Internals

Your provide two functions for the system *map* and *reduce*

### Map

Given data the function splits it into the Key-Value pairs

### Reduce

Key-Value pairs are composed into the output

## Example

Given texts count how many words it have starting on a particular letters.

There are four chunks:

- `apple, avocado`
- `ananas, banana`
- `apricot, anchois, cod`
- `broccoli, bacon, beans`

given to the *map* function it produces the following Key-Value pairs

- `a:2`
- `a:1, b:1`
- `a:2, c:1`
- `b:3`

then the system shuffle data and combine it by keys

- `a:2, a:1, a:2
- `b:1, b:3`
- `c:1 `

and then each chunk is given to a *reduce* function which combine it together

- `a:5`
- `b:4`
- `c:1`

Then system join data into one blob `a:5, b:4, c:1`

```mermaid
graph TB

A[("
apple
avocado")]

B[("
ananas
banana")]

C[("
apricot
anchois
cod")]

D[("
broccoli
bacon
beans")]


A --map--> map_A[a:2]
B --map--> map_B[a:1, b:1]
C --map--> map_C[a:2, c:1]
D --map--> map_D[b:3]

map_A -.shuffle.-> a
map_B -.shuffle.-> a
map_C -.shuffle.-> a
map_C -.shuffle.-> c
map_D -.shuffle.-> b

a[a:2, a:1, a:2] --reduce--> reduced_a[a:5]
b[b:1, b:3] --reduce--> reduced_b[b:4]
c[c:1] --reduce--> reduced_c[c:1]

result[(a:5, b:4, c:1)]
reduced_a -.-> result
reduced_b -.-> result
reduced_c -.-> result
```

> [!INFO] See
> [reading-list](reading-list.md)
