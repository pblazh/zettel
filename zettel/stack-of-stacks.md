---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.23 11:27
tags: [coding-task, stack]
---

# Stack of stacks

Given a data structure `stack with a limited capacity` implement a stack with unlimited capacity, ie stack of stacks.

```python
class Stack:
    def __init__(self, capcity):
        self._capacity = capcity
        self._current = 0
        self._stacks= [[]]

    def push(self, val):
        if len(self._stacks[self._current]) == self._capacity:
            self._stacks.append([])
            self._current += 1

        self._stacks[self._current].append(val)

    def pop(self):
        val = self._stacks[self._current].pop()
        if len(self._stacks[self._current]) == 0:
            self._current = max(0, self._current - 1)
        return val


s = Stack(3)
s.push(0)
s.push(1)
s.push(2)
s.push(3)
s.push(4)
s.push(5)
s.push(6)
assert s.pop() == 6
assert s.pop() == 5
assert s.pop() == 4
assert s.pop() == 3
assert s.pop() == 2
assert s.pop() == 1
assert s.pop() == 0

print("done\n")
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 3.3
