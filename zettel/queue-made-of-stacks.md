---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, queue, stack]
---

# Make a queue made of stacks

Implement a queue using two stacks.

```python
class Queue():
	def __init__(self):
		self._is_push = True
		self._pop_stack = []
		self._push_stack = []

	def _copy(self, src, dst):
		while len(src) > 0:
			dst.append(src.pop())

	def enqueue(self, val):
		if not self._is_push:
			self._copy(self._pop_stack, self._push_stack)
			self._is_push = True
		self._push_stack.append(val)

	def dequeue(self):
		if self._is_push:
			self._copy(self._push_stack, self._pop_stack)
			self._is_push = False
		return self._pop_stack.pop()

q = Queue()
q.enqueue(0)
q.enqueue(1)
assert q.dequeue() == 0
q.enqueue(2)
q.enqueue(3)
assert q.dequeue() == 1
assert q.dequeue() == 2
assert q.dequeue() == 3

print("success\n")
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 3.4
