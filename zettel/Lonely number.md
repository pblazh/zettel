---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Lonely number

Given a list of numbers where al the numbers except one have a pair. Find that one number without a pair.

## Solution

If you make *xor* of the same number you'll receive *0* so if you *xor* all the numbers in the list you'll have a number which has no pair.

```python
numbers = [0, 1, 2, 1, 2]
result = 0

for n in numbers:
    result = result ^ n

assert result == 0
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
