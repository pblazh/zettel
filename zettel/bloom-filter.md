---
aliases: 
created: 2024.01.25 12:09
updated: 2024.07.24 10:15
tags: [note, programming, system-design]
---

# Bloom filter

Bloom filter is a data structure which gives a fast answer if value does not exists in a set or **probably** exists

The bloom filter is a set of bits. To put a value to the set. First you have to calculate a hash and then *OR* it with the filter.

![](../excalidraw/bloom-filter.excalidraw.md)

Then to check if value in the set, calculate hash and check bits.

- if all bits already set then **probably** the value in the set
- if on of the bit is not set then value **definitely** is not in set

Downside of [bloom-filter](bloom-filter.md) is that you can not remove value from the set, another thing the accuracy depends on the size and hash functions used and you have to calculate it in advance.

To make it more accurate many hash functions are used at once and every hash is **OR**ed with filter.

## Counting Bloom filter

To make removal of a value possible instead of storing bits could be used integer counters

![](../excalidraw/counting-bloom-filter.excalidraw.md)

> [!INFO] See
