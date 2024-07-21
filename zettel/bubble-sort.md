---
aliases: 
created: 2024.07.16 04:56
updated: 2024.07.21 09:32
progress: DONE
tags: [coding-task]
---

# Bubble sort

## Solution

```python
def bubble_sort(lst):
    # write your code here
    flipped = False
    for i in range(len(lst) - 1):
        for j in range(len(lst) - 1 - i):
            k = j + 1
            if lst[j] > lst[k]:
                lst[j], lst[k] = lst[k], lst[j]
                flipped = True
        if not flipped:
            return lst
    return lst

sorted = bubble_sort([1,15,6,8,2,5,9])


assert sorted == [1, 2, 5, 6,8,9, 15]
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
