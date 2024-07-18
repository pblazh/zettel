---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Zero Sum Subarray

You're given a list of integers numbers. Write a function that returns a boolean representing whether there exists a zero-sum subarray of numbers.

A zero-sum subarray is any subarray where all of the values add up to zero. A subarray is any contiguous section of the array. For the purposes of this problem, a subarray can be as small as one element and as long as the original array.

## Solution

Calculate sums from of subarrays `[0, i]` from the beginning to the end of a given array.

- If sum equals 0 -- it means that `$ sum _(n=0) ^(n=i) n = 0 $`
- If sum repeated twice it means the difference between the first occurrence `i1` and the second one `i2` is zero, `$ sum _(n=i1) ^(n=i2) n = 0 $`.

```python
def is_zero_subarrays(numbers):
    if len(numbers) == 0:
        return False        
        
    sums = [numbers[0]]
    for n in numbers[1:]:
        sums.append(sums[-1] + n)

    for i, s in enumerate(sums):        
        if s == 0 or sums.count(s) > 1:
            return True
    return False

assert is_zero_subarrays([1, 2, -2, 3]) == True
assert is_zero_subarrays([1, 2, 2, 3]) == False
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
