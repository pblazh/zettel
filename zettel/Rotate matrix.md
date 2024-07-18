---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, array]
---

# Rotate matrix

Rotate matrix in place.

## Example

```
1 2 3      7 4 1
4 5 6  ->  8 5 2
7 8 9      9 6 3
```

## Solution

For each node calculate four other nodes on the same ring and move values clockwise. Do that in a loop in a next order

```
1 2 3 4 0
0 5 6 0 0
0 0 0 0 0
0 0 0 0 0
0 0 0 0 0
```

```python
import math as m
given = [
    ['00', '01', '02', '03', '04', '05', '06'],
    ['23', '24', '25', '26', '27', '28', '07'],
    ['22', '39', '40', '41', '42', '29', '08'],
    ['21', '38', '47', '48', '43', '30', '09'],
    ['20', '37', '46', '45', '44', '31', '10'],
    ['19', '36', '35', '34', '33', '32', '11'],
    ['18', '17', '16', '15', '14', '13', '12'],
]

expected = [
    ['18', '19', '20', '21', '22', '23', '00'],
    ['17', '36', '37', '38', '39', '24', '01'],
    ['16', '35', '46', '47', '40', '25', '02'],
    ['15', '34', '45', '48', '41', '26', '03'],
    ['14', '33', '44', '43', '42', '27', '04'],
    ['13', '32', '31', '30', '29', '28', '05'],
    ['12', '11', '10', '09', '08', '07', '06'],
]

def rotate_ring(m, last, y, x):
    t = m[y][x]
    m[y][x] = m[last-x][y]
    m[last-x][y] = m[last-y][last-x]
    m[last-y][last-x] = m[x][last-y]
    m[x][last-y] = t

def rotate(m):
    assert len(m) == len(m[0])

    l = len(m)
    for y in range(l//2):
        for x in range(l-(y*2)-1):
            rotate_ring(m, l-1,y, x+y)
    return m

rotate(given)

assert given == expected
print("\n")
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.7
