---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# Length run compression

Create a function to compress string by counting repetitions

## Example

```python
def dump(counter, ch):
    return f'{counter}{ch}' if counter > 1 else ch

def encode(input):
    if not input: return input

    output = ""
    counter = 0
    last = ""

    for ch in input:
        if ch == last:
            counter += 1
        else:
            output += dump(counter, last)
            counter = 1
            last = ch

    output += dump(counter, last)
    return output

assert encode("aabccccd") == "2ab4cd"
assert encode("abc") == "abc"
assert encode("a") == "a"
assert encode("") == ""
```

> [!INFO] See
> [Cracking the coding interview](Cracking%20the%20coding%20interview.md) 1.6
> [Coding tasks](Coding%20tasks.md)
