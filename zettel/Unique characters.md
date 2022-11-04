---
created: 2022.08.11
progress: DONE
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

> [[Cracking the coding interview]] 1.1

