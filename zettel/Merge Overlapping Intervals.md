---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Merge Overlapping Intervals

Write a function that takes in a non-empty array of arbitrary intervals, merges any overlapping intervals, and returns the new intervals in no particular order.

Each interval interval is an array of two integers, with interval `[0]` as the start of the interval and interval `[1]` as the end of the interval.

Note that back-to-back intervals aren't considered to be overlapping. For example, `[1, 5]` and `[6, 7]` aren't overlapping; however, `[1, 6]` and `[6, 7]` _are_ indeed overlapping.

Also note that the start of any particular interval will always be less than or equal to the end of that interval.

## Solution

Sort interval by the beginning and then iterate trying to merge a consecutive with the previous.

```python
def merge_overlapping(intervals):
    # Write your code here.
    intervals.sort()
    
    result = [intervals[0]]
    for interval in intervals[1:]:
        if interval[0] > result[-1][1]:
            result.append(interval)            
        else:
            result[-1] = [result[-1][0], max(result[-1][1], interval[1])]
            
    return result

assert merge_overlapping(
    [[1, 2], [3, 5], [4, 7], [6, 8], [9, 10]]
) == [[1, 2], [3, 8], [9, 10]]
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
