---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, data-structure]
---

# Create a minimum stack [Data structure](Data%20structure.md)

Create a stack which in addition to pop has `min` which returns a minimum element.

## Solution

Have a stack of the minimal values. Each time pushed value is less or equal last minimum push it to the minimums stack. Each time pop value which is equal last minimum pop it from the minimums stack as well.

```python
class MinStack():
    def __init__(self):
        self._min = []
        self._store = []

    def push(self, value):
        self._store.append(value)
        if len(self._min) == 0 or value <= self._min[-1]:
            self._min.append(value)

    def pop(self):
        if self._store[-1] == self.min():
            self._min.pop()
        return self._store.pop()

    def min(self):
        return self._min[-1]

    def __str__(self):
        return f"<{self.min()} {str(self._store)}>"

out = []
stack = MinStack()

for n in [2, 1, 3, 0]:
    stack.push(n)
    out.append(str(stack))

for _ in range(3):
    stack.pop()
    out.append(str(stack))


assert out == [
        '<2 [2]>',
        '<1 [2, 1]>',
        '<1 [2, 1, 3]>',
        '<0 [2, 1, 3, 0]>',
        '<1 [2, 1, 3]>',
        '<1 [2, 1]>',
        '<2 [2]>'
        ]

```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 3.2
> [Coding tasks](Coding%20tasks.md)
