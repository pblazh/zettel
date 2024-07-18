---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task, tree]
---

# Evaluation tree

You're given a tree where value is a number if number is positive it is just a number if it is negative it is an mathematical operation.

| value | operation |
| ----- | --------- |
| -1    | +         |
| -2    | -         |
| -3    | //        |
| -4    | *         |

Evaluate a [Tree](Tree.md) to a single value.

## Solution

Evaluate each node bottom up.

```python
ops = {
    -1: lambda a, b: a + b,
    -2: lambda a, b: a - b,
    -3: lambda a, b: a // b,
    -4: lambda a, b: a * b,
}

def evaluate(tree):
    if tree["value"] < 0:
        a = evaluate(tree["left"])
        b = evaluate(tree["right"])
        return ops[tree["value"]](a, b)
    
    return tree["value"]

expression = {
    "value": -3,
    "left":{ "value": 9 },
    "right":{
        "value": -2,
        "left": { "value": 4 }, 
        "right": { "value": 6 }, 
    }
}

assert evaluate(expression) == -5
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
