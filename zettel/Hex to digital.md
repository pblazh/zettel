---
created: 2022.08.27_09:07:28
progress: DONE
updated: 2023.07.25_06:31:54
---

#coding-task

# Hex to digital

Write a function `htoi` to transform a string with hex digit into a string with decimal digits

#### Solution:

Notice recursive `itoa`

```python

def htoi(a):
    return '0123456789ABCDEF'.find(a)

def itoa(n):
    if n < 10:
        return str(n)

    d = int(n % 10)
    v = itoa(int(n / 10))
    return f'{v}{d}'


def htoa(a):
    val = 0
    for ch in a:
        val = val * 16 + htoi(ch)

    return itoa(val)

assert htoa('8FE1') == str(int('8FE1', 16))

print('Done\n')
```

> [!INFO] See
> [[Coding tasks]]