---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, array, 1, 2]
---

# Find common elements in arrays

## Given

`[13, 35, 27, 49 55, 40, 59]`

`[ 55, 17, 39, 40,58, 60, 35]`

## Find

`35, 40, 55`,

> [!HINT]-
> Consider sorting, binary search, [Hash table](Hash%20table.md)

# Solution

Transform first array into a hash-map and then iterate through the second array checking if element is in the hash-map.

```python
def find_common(a, b):
    a_ = {}
    common = []

    for item in a: # O(n)
        a_[item] = True

    for item in b: # O(n)
        if item in a_: # O(1)
            common.append(item)

    return common

assert find_common(
   [13, 35, 27, 49, 55, 40, 59], [ 55, 17, 39, 40, 58, 60, 35]
   ) == [55, 40, 35]
```

# Solution

Sort arrays and them advance through them using two pointers, while compare elements.

```python
def find_common(a, b):
    a = sorted(a) # O(n log n)
    b = sorted(b) # O(n log n)

    i = j = 0
    common = []
    while i < len(a) and j < len(b): # O(n)
        if a[i] == b[j]:
            common.append(a[i])
            i += 1
            j += 1
            continue

        if a[i] < b[j]:
            i += 1
        else:
            j += 1

    return common

assert find_common(
   [13, 35, 27, 49, 55, 40, 59], [ 55, 17, 39, 40, 58, 60, 35]
   ) == [35, 40, 55]
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
