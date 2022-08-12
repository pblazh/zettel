---
created: 2022.08.11
progress: PENDING
---
#coding-task #array #string

# Generate string permutations
Generate all the permutations of characters in a string. 

###### Given:
`abc`
###### Generate:
 `abc`, `acb`, `bac`, `bca`, `cab`, `cba`,

Permutation is `one of the characters` + `permutated rest`

```Python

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