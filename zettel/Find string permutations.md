---
aliases: 
created: 2023.07.28 08:32
progress: TODO
updated: 2024.07.17 07:37
tags: [coding-task, array, string]
---

# Find string permutations

Given a bigger and a smaller strings find all the permutations of the smaller one in the bigger one.

## Given

`abc` and `dabcdddcbadd`

## Find

`d`abc`ddd`cba`dd`

```python
def permutations(pattern, input):
    first = pattern[0]

    return []

print(permutations("abc", "dabcdddcbadd"))
assert permutations("abc", "dabcdddcbadd") == ['abc', 'cba']
print("\n")
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
