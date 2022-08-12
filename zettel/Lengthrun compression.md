---
created: 2022.08.11
progress: PENDING
---
#coding-task #string 

# Length run compression
Create a function to compress string by counting repetitions

#### Example:
```Python
def dump(counter, ch):
    return f'{counter}{ch}' if counter > 1 else ch

def encode(input):
    if not input: return input

    output = ""
    counter = 0
    last = ""

    for ch in input:
        counter += 1
        if ch != last:
            output += dump(counter - 1, last)
            counter = 1
            last = ch

    output += dump(counter, last)
    return output

assert encode("aabccccd") == "2ab4cd"
assert encode("abc") == "abc"
assert encode("a") == "a"
assert encode("") == ""
```

> [[Cracking the coding interview]] 1.6