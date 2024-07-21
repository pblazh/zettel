---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.21 09:29
progress: DONE
tags: [coding-task]
---

# Array Of Products

Write a function that takes in a non-empty array of integers and returns an array of the same length, where each element in the output array is equal to the product of every other number in the input array.

In other words, the value at output[i] is equal to the product of every number in the input array other than input[i].

> [!IMPORTANT] Note that you're expected to solve this problem without using division.

## Solution

Solution description

Iterate over the input array from left to right and from right to left rembering the product so far. The iterate one more time calculating the product with an element by multiplying a product of a left subarray and a right subarray.

Remembers about special cases as zeroes and an one element array.

```python
def array_of_products(array):
    zeroes = array.count(0)

    if len(array) < 2:
        return [1]
        
    if len(array) == 2:
        return array[::-1]

    if zeroes > 1:
        return [0] * len(array)    

    if zeroes == 1:
        total = 1        
        for x in array:
            total = total * x if x != 0 else total
        return [total if x == 0 else 0 for x in array]   
    
    lefts = array[0:1]
    for el in array[1:]:
        lefts.append(lefts[len(lefts) - 1] * el)

    rights = array[-1:]
    for el in array[-2::-1]:
        rights.append(rights[len(rights) - 1] * el)
    rights = rights[::-1]
    

    result = [None] * len(array)
    result[0] = rights[1]
    result[-1] = lefts[-2]
    
    for i in range(len(array)-2):
        result[i + 1] =  lefts[i] * rights[i + 2]

    return result


assert array_of_products([5, 1, 4, 2]) == [8, 40, 10, 20]
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
