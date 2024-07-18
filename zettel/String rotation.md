---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# Check if a string is rotation of an another string

Assume you have a function `is_substring(a:str, b:str) -> bool` Check if a is rotation of a b using only one call of the `is_substing`

## Solution

```python
def is_rotation(a, b):
    return len(a) == len(b) and (a in (b * 2))

assert is_rotation("waterbottle", "erbottlewat")
assert not is_rotation("watterbottle", "milkbottle")
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.9
