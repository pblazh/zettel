---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.21 09:31
tags: [coding-task, string, sorting]
---

# Biggest sum of numbers

Given a list of numbers. Find a biggest possible concatenated number.

ie.

sum of 3 from `6, 61, 69, 5, 12` is `69 6 61 -> 69661`

## Solution

Sort numbers by comparing concatenated pairs, then take top `N`

```python

from functools import cmp_to_key

input = [6, 61, 69, 5, 12]
n = 3
def cmp(a, b):
    if a == b:
        return 0
    return 1 if str(a) + str(b) < str(b) + str(a) else -1

input.sort(key=cmp_to_key(cmp))
assert input[0:3] == [69,6,61]

print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
