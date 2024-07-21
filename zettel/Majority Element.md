---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Majority Element

Write a function that takes in a non-empty, unordered array of positive integers and returns the array's majority element.

An array's majority element is an element of the array that appears in over half of its indices.

You can assume that the input array will always have a majority element.

## Solution

### Naive

Sort the input and then select the middle element. As it is stated that there is always a majority element so it's continuous repeating chunk will definitely go over the middle.

```python
def majority(array):
    array.sort()
    return array[len(array)//2]

assert majority([1, 2, 3, 2, 2, 1, 2]) == 2
print('Done')
```

Time complexity is `$ O(n * log n) $` because of sorting and space complexity depends on the sorting [algorithm](algorithm.md)

### Smart

Use [Greedy algorithm](Greedy%20algorithm). Start with the subarray of the first element. It has a majority element by default, then extend subarray by one, if the same element is added the majority remains, but if different elements wore added more then previous majority, it means that subarray has no majority.

At this step we could ignore the subarray as even if there was a final majority element in this subarray it is still a majority in the rest of it.

```python
def majority(array):
    found = array[0]
    count = 1
    point = 1

    while point < len(array):
        count = count + (1 if found == array[point] else -1)
        
        if count == 0:
            count = 1
            found = array[point]
            
        point += 1
        
    return found

assert majority([1, 2, 3, 2, 2, 1, 2]) == 2
print('Done')
```

Time complexity is `$ O(n) $` and space complexity is `$ O(1) $`

### Bit manipulation solution

Go over all the bits in numbers one by one. If this bit is set on a *majority* number it is also set for most of the numbers.

```python
def majority(array):
    bits = 16
    answer = 0
    for bit in range(bits):
        counter = 0
        current_bit = 1 << bit
        for n in array:
            if n & current_bit:
                counter += 1
        if counter > len(array) / 2:
            answer ^= current_bit
    return answer

assert majority([1, 2, 3, 2, 2, 1, 2]) == 2
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
