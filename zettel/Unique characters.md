---
created: 2022.08.12_04:00:43
progress: DONE
updated: 2023.07.23_10:41:38
---

#coding-task #string

# Find if string contains only unique characters

Generate all the permutations of characters in a string.

###### Given:

`abc`

###### Return:

`true`,

```python
def is_unique(input):
    return len(input) == len(set(input))

assert is_unique("abc")
assert not is_unique("abac")
```

> [!INFO] See
> [[Cracking the coding interview]] 1.1
> [[Coding tasks]]

