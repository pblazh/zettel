---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# Reverse polish notation

Create a calculator to calculate in a reverse polish notation

## Solution

Read tokens one by one. If token is number push it to stack, if token is an operation get operands from the stack and push result back

```python
from string import digits

def calculate(input):
    stack = []
    for ch in input:
        if ch in digits:
            stack.append(int(ch))

        if ch == '+':
            stack.append(stack.pop() + stack.pop())
        if ch == '*':
            stack.append(stack.pop() * stack.pop())

    return stack[0]

assert calculate('5 6 * 7 +') == 5 * 6 + 7
print('done\n')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
