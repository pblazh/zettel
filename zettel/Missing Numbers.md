---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Missing Numbers

You're given an unordered list of unique integers nums in the range `[1, n]`, where n represents the length of nums + 2. This means that two numbers in this range are missing from the list.

Write a function that takes in this list and returns a new list with the two missing numbers, sorted numerically.

If given `[1, 4, 3]` outputs `[2, 5]`, meaning the completed list should be `[1, 2, 3, 4, 5]`

## Solution

### Brute force

Sort an array then iterate and look for a missed number.

```python
def missing_numbers(nums):
    # Write your code here.    
    nums = sorted(nums)
    
    result = []
    ptr = 0
    
    while ptr < len(nums):
        expected =  ptr + 1 + len(result)
        if nums[ptr] == expected:
             ptr += 1
        else:
            result.append(expected)
           

    if len(result) == 0:
        return [len(nums) + 1, len(nums) + 2]

    if len(result) == 1:
        return [result[0], len(nums) + 2]        
    
    return result

assert missing_numbers([1, 4, 3]) == [2, 5]
print('Done')
```

### Smart

Find a sum of missing numbers which is a sum of full list - sum of given list. Now you know that you need two numbers, one of them is smaller then the half of expected sum and other is bigger.

When a middle is found, repeat the first step but consider only numbers which are `$ <= $` middle.

```python
def missing_numbers(nums):
    max_value = len(nums) + 2

    expected_sum = max_value * (max_value + 1) // 2
    total_sum = sum(nums)    
    missed_sum = (expected_sum - total_sum)
    
    middle = missed_sum // 2
    expected_left_sum = middle * (middle + 1) // 2
    total_left = sum((n for n in nums if n <= middle))
    missed_left = expected_left_sum - total_left

    return [missed_left, missed_sum - missed_left]
    
assert missing_numbers([1, 4, 3]) == [2, 5]
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
