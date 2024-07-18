---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task, sorting]
---

# Counting sort

Implement sort by counting

## Solution

Count occurrences of each element and then fill the array. It is the fastest solution if number of different values is limited.

Complexity if `O(n log n)` where n is number of unique values or `O(n)` if possible values are known in advance.

```python
def counting(lst):
    counter = {} 
    for val in lst:
        counter[val] = counter.get(val, 0) + 1

    values = sorted(counter.keys())
    output = []

    for value in values:
        output += [value] * counter[value] 

    return output

input =  [3, 0, 3, 6, 3, 1, 5, 3, 5, 99]
output = [0, 1, 3, 3, 3, 3, 5, 5, 6, 99]

assert counting(input) == output
print('Done')
```

PS.

If possible values are known counter could be stored in an array, so no need for an additional sort.

In real life it is better not to recreate an array but rather iterate over it and fill the values.

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
