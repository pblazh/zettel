---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, programming, data-structure]
---

# Hash table [Data structure](Data%20structure.md)

Collision resolution methods:

## With linked lists

All the items with the same hash keep in a linked list and iterate over it to find a key

## Linear

Store all the values in an array. Calculate an index from the hash. If place is already occupied check if next place is empty. When found there are no empty space recreate a table for bigger capacity

## Square

Similar to linear but insert consequence element into index which is calculated hash + powers of 2 ie. n+2, 4, 8 etc
