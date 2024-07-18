---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, data-structure]
---

# Minimum heap tree [Data structure](Data%20structure.md)

Create a minimum heap [Tree](Tree.md)

## Solution

```mermaid
flowchart TB
0 --> 1
0 --> 2
1 --> 3
1 --> 4
2 --> 5
2 --> 6
3 --> 7
3 --> 8
4 --> 9
4 --> 10
5 --> 11
5 --> 12
6 --> 13
6 --> 14
```

[Tree](Tree.md) is stored in an array. Parent node is `child node index // 2`. Children is `parent index * 2 + 1 + 2`

When inserting append to the end and then swap with parent node as long as parent value is bigger than a child value.

When popping. Return the head. Put the last element in the head position and sink it down swapping with a smaller child as long as parent node value is bigger than child node value.

```python

class Heap:
    @staticmethod
    def get_parent(n):
        return n // 2

    @staticmethod
    def get_children(n):
        return n * 2 + 1, n * 2 + 2

    def _swap(self, a, b):
        self._store[a], self._store[b] = self._store[b], self._store[a]

    def _float_up(self):
        n = len(self._store) - 1
        while n > 0:
            p = Heap.get_parent(n)
            if self._store[p] > self._store[n]:
                self._swap(n, p)
            else:
                return

    def _sink_down(self):
        n = 0
        l = len(self._store)
        while n < l:
            left, right = Heap.get_children(n)

            val = self._store[n]
            l_val = self._store[left] if left < l else None
            r_val = self._store[right] if right < l else None

            if left < l and l_val < val and (r_val is None or l_val < r_val):
                self._swap(n, left)
                n = left
            elif right < l and r_val < val:
                self._swap(n, right)
                n = right
            else:
                return


    def push(self, value):
        self._store.append(value)
        self._float_up()

    def pop(self):
        value = self._store[0]
        self._swap(0, len(self._store) - 1)
        self._store.pop()

        self._sink_down()
        return value

    def __init__(self):
        self._store = []

heap = Heap()
heap.push(5)
heap.push(1)
heap.push(3)
heap.push(2)
heap.push(4)

assert heap.pop() == 1
assert heap.pop() == 2
assert heap.pop() == 3
assert heap.pop() == 4
assert heap.pop() == 5

print('Done\n')
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 4.2
> [Coding tasks](Coding%20tasks.md)
