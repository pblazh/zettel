---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Longest peak

Write a function that takes in an array of integers and returns the length of the longest peak in the array.

A peak is defined as adjacent integers in the array that are **strictly** increasing until they reach a tip (the highest value in the peak), at which point they become **strictly** decreasing. At least three integers are required to form a peak.

For example, the integers 1, 4, 10, 2 form a peak, but the integers 4, 0, 10 don't and neither do the integers 1, 2, 2, 0. Similarly, the integers 1, 2, 3 don't form a peak because there aren't any strictly decreasing integers after the 3.

## Solution

Iterate over an array checking if there is pointer inside of a possible peak. When condition broke check if it was the longest peak so far.

A proposed solution was to iterate until found a tip of a pick and then expand outwards.

```python
def skip(array, i):  
    while i < len(array) - 1 and array[i] >= array[i + 1]:
        i += 1
    return i
    
def consume(array, i):    
    while i < len(array) - 1 and array[i] < array[i + 1]:
        i += 1

    j = i
    while j < len(array) - 1 and array[j] > array[j + 1]:
        j += 1

    if j == i:
        return j, False
        
    return j, True

    
def longest_peak(array):
    # Write your code here.
    if len(array) < 3:
        return 0
    
    found = 0
    pointer = 0

    while pointer < len(array) - 1:
        pointer = skip(array, pointer)
        advanced, consumed = consume(array, pointer)
        if consumed:
            found = max(found, advanced - pointer + 1)
            
        pointer = advanced
 
        
    return found

assert longest_peak([1, 2, 3, 3, 4, 0, 10, 6, 5, -1, -3, 2, 3]) == 6
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
