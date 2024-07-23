---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, stack]
---

# Sort a stack

Sort a stack so minimal elements are on the top. You might use another temporal stack, but no other data structures.

## Solution

When pushing use insertion sort with a temporal stack

```python
class Stack():
    def __init__(self):
        self._store = []

    def push(self, value):
        self._store.append(value)

    def pop(self):
        return self._store.pop()

    def peek(self):
        return self._store[-1]

    def __len__(self):
        return len(self._store)

    def __str__(self):
        return str(self._store)

class SortedStack():
    def __init__(self):
        self._store = Stack()

    def push(self, value):
        tmp = Stack()
        while len(self._store) > 0 and self._store.peek() < value:
            tmp.push(self._store.pop())

        self._store.push(value)

        while len(tmp) > 0:
            self._store.push(tmp.pop())

    def pop(self):
        return self._store.pop()

    def __str__(self):
        return str(self._store)

out = []
stack = SortedStack()

for n in [2, 1, 3, 0]:
    stack.push(n)
    out.append(str(stack))

assert out == [
        '[2]',
        '[2, 1]',
        '[3, 2, 1]',
        '[3, 2, 1, 0]'
    ]
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 3.5
