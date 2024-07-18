---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# First Duplicate Value

Given an array of integers between 1 and n, inclusive, where n is the length of the array, write a function that returns the first integer that appears more than once (when the array is read from left to right).

## Solution

Brute force solution is `$ O(n ^ 2) $` of time and `$ O(1) $` of space.

```python
def first_duplicate(array):
    for i, el in enumerate(array):
        try:
            array.index(el, 0, i)
            return el
        except ValueError:
            pass
    return -1

assert first_duplicate([2, 1, 5, 2, 3, 3, 4]) == 2
print('Done')
```

Smarter solution is `$ O(n) $` of time and `$ O(n) $` of space unless you're fine with mutating an input array.

As it is stated that values small and we know what is the biggest one we could use an array to store found values. You could also use map, but here is the question which is faster in real life a *map* or a *brute force*.

```python
def first_duplicate(array):
    found = [False] * (len(array) + 1)
    for i, el in enumerate(array):
        if found[el]:
            return el
        found[el] = True
    return -1

assert first_duplicate([2, 1, 5, 2, 3, 3, 4]) == 2
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
