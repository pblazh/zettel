---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, array]
---

# Canvas strokes

Digital graphics tools often make available a "bucket fill" tool that will only paint adjacent cells . In one `fill`, a modified bucket tool recolours adjacent cells (connected horizontally or vertically but not diagonally) that have the same colour. Given a picture represented as a 2-dimensional array of letters representing colours, find the minimum number of fills to completely repaint the picture.

## Example

picture= ["aabba", "aabba", "aaacb"]

Each string represents a row of the picture and each letter represents a cell's colour. The diagram below shows the 5 fills needed to repaint the picture. It takes two fills each for `a` and `b`, and one for `c`. The array picture is shown below

```
 a a b b a      1 1 2 2 3
 a a b b a -->  1 1 2 2 3
 a a a c b      1 1 1 4 5
```

## Solution

Use recursive call to fill nearest cells and skip already visited. Count how many time an unvisited cell to paint was found

```python

def get_strokes(picture):
    strokes = 0
    visited = [[False for y in x] for x in picture]

    def fill(y, x, color):
        inside_rows = 0 <= y < len(visited)
        inside_columns = 0 <= x < len(visited[0])

        if (not inside_rows
            or not inside_columns
            or visited[y][x]
            or color != picture[y][x]):
            return

        visited[y][x] = True
        fill(y-1, x, color)
        fill(y+1, x, color)
        fill(y, x-1, color)
        fill(y, x+1, color)

    for y, line in enumerate(picture):
        for x, pixel in enumerate(line):
            if not visited[y][x]:
                fill(y, x, pixel)
                strokes += 1

    return strokes

assert get_strokes(["aabba", "aabba", "aaacb"]) == 5
print('Done\n')
```

> See [Coding tasks](Coding%20tasks.md)
