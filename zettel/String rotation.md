---
created: 2022.08.11
progress: TODO
---
#coding-task #string 

# Check if a string is rotation of an another string
Assume you have a function `is_substring(a:str, b:str) -> bool` Check if a is rotation of a b using only one call of the `is_substing`

#### Solution:
```Python
def is_rotation(a, b):
    return True

assert is_rotation("watterbottle", "erbottlewat")
assert not is_rotation("watterbottle", "milkbottle")
```

> [[Cracking the coding interview]] 1.9