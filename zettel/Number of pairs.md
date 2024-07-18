---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, array]
---

# Number of pairs

 Given an array of distinct integer values, count the number of pairs of integers that have difference `k`

 For example given an array `[1, 7, 5, 9, 2, 12, 3]` and the difference `k = 2`, there are `4` pairs with difference `2 -> (7, 5), (7, 9), (1, 3), (5, 3)`

>[!HINT]-
>Use sorting

## Solution

Go over list and store which number could make pair with the current one.

```python
def main(lst, k): # O(n)
    storage = {}

    def get_pair(x): # O(log n)
        return storage.get(x, [])

    def store(k, x): # O(log n)
        less = x - k
        more = x + k

        less_bucket = storage.get(less, [])
        storage[less] = less_bucket

        more_bucket = storage.get(more, [])
        storage[more] = more_bucket

        less_bucket.append(x)
        more_bucket.append(x)

    counter = 0
    for x in lst: # O(n)
        pair = get_pair(x)
        counter += len(pair)
        store(k, x)

    return counter

result = main([ 1, 7, 5, 9, 2, 12, 3], 2)


print(result)
print('\n')

```

> See [Coding tasks](Coding%20tasks.md)
