---
created: 2022.08.11_03:07:14
progress: DONE
updated: 2023.07.25_06:31:13
---

#coding-task #array #string

# Generate string permutations

Generate all the permutations of characters in a string.

###### Given:

`abc`

###### Generate:

`abc`, `acb`, `bac`, `bca`, `cab`, `cba`,

Permutation is `one of the characters` + `permutated rest`

```python

def permutations(input, cache={}):
    if len(input) == 1:
        return [input]

    key = ''.join(sorted(input))
    if key in cache:
        return cache[key]

    output = []
    for i, ch in enumerate(input):
        rest = permutations(input[:i] + input[i + 1:], cache)
        output.extend([ch + x for x in rest])

    cache[key] = output
    return output

print(permutations("abcd"))
print("\n")
```

> [!INFO] See
> [[Coding tasks]]