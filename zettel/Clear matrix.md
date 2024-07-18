---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, array]
---

# Clear matrix

[Rotate matrix](Rotate%20matrix.md) in place.

## Example

```
1 2 3          1 0 3
4 5 6 + 1,1 -> 0 0 0
7 8 9          7 0 9
```

## Solution

```python
def clear_matrix(matirx, x, y):
    for i in range(len(matrix)):
        matrix[i][x] = 0

    for i in range(len(matrix[0])):
        matrix[y][i] = 0


matrix = [ [1, 2, 3], [4, 5, 6], [7, 8, 9]]
clear_matrix(matrix, 1, 1)

assert matrix == [[1, 0, 3], [0, 0, 0], [7, 0, 9]]
print("\n")
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.8
> [Coding tasks](Coding%20tasks.md)
