---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# One away

There is three ways to edit a string: remove, add and replace. Create a function which checks if one string could be transformed into another in one move.

## Solution

Go through strings symbol by symbol.

- If difference is found for a second time return `False`
- If difference is found for a fist time and strings have the same length, just remember the fact and move further
- If difference is found for a fist time and one string is longer shift it on one position, remember the fact and move further

```python
def is_one_away(a, b):
    if abs(len(a) - len(b)) > 1:
        return False

    a_ptr, b_ptr = 0, 0
    found = False

    while a_ptr< len(a) and b_ptr < len(b):
        if a[a_ptr] != b[b_ptr]:
            if found:
                return False

            found = True

            if len(a) > len(b):
                a_ptr += 1
            elif len(b) > len(a):
                b_ptr += 1


        a_ptr += 1
        b_ptr += 1

    return True

assert is_one_away('pale',  'ple')
assert is_one_away('pales', 'pale')
assert is_one_away('pale', 'psale')
assert is_one_away('pale', 'bale')
assert not is_one_away('pale', 'palestine')
assert not is_one_away('pale', 'bake')

print('\n')
```

> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.5
