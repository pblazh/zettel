---
created: 2022.08.11
progress: PENDING
---
#coding-task #array #string

# Find string permutations
Given a bigger and a smaller strings find all the permutations of the smaller one in the bigger one.
###### Given:
`abc` and `dabcdddcbadd`
###### Find:
 `d`abc`ddd`cba`dd`

```Python
def permutations(pattern, input):
    first = pattern[0]
    
    return []

print(permutations("abc", "dabcdddcbadd"))
assert permutations("abc", "dabcdddcbadd") == ['abc', 'cba']
print("\n")
```