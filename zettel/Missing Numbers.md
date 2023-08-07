---
created: 2023.08.07_07:41:39
updated: 2023.08.07_07:26:04
progress: TODO
---

#coding-task

# Missing Numbers

You're given an unordered list of unique integers nums in the range `[1, n]`, where n represents the length of nums + 2. This means that two numbers in this range are missing from the list.

Write a function that takes in this list and returns a new list with the two missing numbers, sorted numerically.

If given `[1, 4, 3]` outputs `[2, 5]`, meaning the completed list should be `[1, 2, 3, 4, 5]`

#### Solution:

##### Brute force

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

##### Smart

Find a sum of missing numbers which is a sum a sum of full list - sum of given list. Then you know that you have two numbers, one of them is smaller then the half of expected sum and other is bigger. Then generate a list of possibly missed numbers, from 1 to the maximum smaller number. Then iterate over an array and eliminate candidates.

##### Smarter

When a middle found, calculate sums and all the stuff but filter input array in element is `$ <= $` middle or `$ > $` middle

```python
def missing_numbers(nums):
    max_value = len(nums) + 2
    expected_sum = max_value * (max_value + 1) // 2
    
    total = sum(nums)
    
    missed_sum = (expected_sum - total)    
    candidates = list(range(1, missed_sum // 2 + 1))
    
    for n in nums:
        if len(candidates) == 1:
            return [candidates[0], missed_sum - candidates[0]]
        if n in candidates:
            candidates.remove(n)


    return [candidates[0], missed_sum - candidates[0]]
    
assert missing_numbers([1, 4, 3]) == [2, 5]
print('Done')
```

> [!INFO] See
> [[Coding tasks]]