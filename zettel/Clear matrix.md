---
created: 2022.08.12_05:06:03
progress: DONE
updated: 2023.07.25_06:29:42
---

#coding-task #array

# Clear matrix

[[Rotate matrix]] in place.

#### Example:

```
1 2 3          1 0 3
4 5 6 + 1,1 -> 0 0 0
7 8 9          7 0 9
```

#### Solution:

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
> [[Cracking the coding interview]] 1.8
> [[Coding tasks]]

