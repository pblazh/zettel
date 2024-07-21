---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.21 09:31
tags: [note, CS, coding-interview]
---

# Big O

Main values for the Big O

![Big O](../files/big-o-chart.png)

## O(log n)

If problem is halved on each iteration as the binary search, the Big O is usually O(log n)

## Loops

```python
def some(a: list[int]) -> void:
	for e in a:
		print(e)
```

An action **do** is performed on each element of an array. So Big O is equal ==O(n)==

```python
def some(a: list[int]) -> void:
	for e in a:
		for k in a:
			print(e + k)
```

The inner loop has a complexity of ==O(n)== and it is performed for an each iteration of an outer loop which is ==n== times. So the Big O is `$ O(n * n) $` which is `$ O(n ^ 2) $`

```python
def some(a: list[int], b: list[int]) -> void:
	for e in a:
		for k in b:
			print(e + k)
```

Here arrays are different so it is `$ O( n * m ) $`

## Trees

```python
def fib(n: int) -> int :
	if n <= 0:  return 0
	if n == 1:  return 1
	return fib(n-1) + fib(n-2)
```

It actually builds a [Binary tree](Tree.md) of calls.

```mermaid
flowchart TB
	A((4))
	A-->B((3))
	A-->C((2))
	B-->D((2))
	B-->E((1))
	C-->F((1))
	C-->G((0))
```

The big O for a [Tree](Tree.md) is usually is `$ O(branches ^ n) $`

So for this it is equal `$ O(2 ^ n) $`

## Amortized time

**What is big O for insertion into an ArrayList?**

- One insertion is `$ O(1) $`
- After N insertions where is a resize which is `$ O(N) $`
The total is `$ O(1) $` because you can see it as on insertion is `$ O(1) $` of insertion itself + `$ O(1) $` of a future resize, so total is `$ O(1 + 1) $` which = `$ O(1) $`

## Memoization

It usually transforms `$ O(n^m) $` into `$ O(n) $`

## Sorting

It could be done at best at `$ O(n * log n) $`

> [!INFO] See:
> [Best Case Runtime](Best%20Case%20Runtime)
> [Best Conceivable Runtime](Best%20Conceivable%20Runtime.md)
