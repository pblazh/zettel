---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# Find if string contains only unique characters

Generate all the permutations of characters in a string.

## Given

`abc`

## Return

`true`,

```python
def is_unique(input):
    return len(input) == len(set(input))

assert is_unique("abc")
assert not is_unique("abac")
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.1
> [Coding tasks](Coding%20tasks.md)
