---
created: 2022.08.19_06:11:41
progress: DONE
updated: 2023.07.23_10:41:52
---

#coding-task #string

# URLify a string

Write a function to replace all the spaces in a string with `%20`. Use an array of characters with an additional empty space in the end.

###### Given:

`abc def g `

###### Returns:

`abc%20def%20g

```python
def urlfy(arr):
    i = 0
    while i < len(arr):
        char = arr[i]
        if char == ' ':
            j = len(arr)-1
            while j > i+2:
                arr[j] = arr[j - 2]
                j-=1
            arr[i:i+3] = ['%', '2', '0']
            i+=2
        i+=1
    return arr

assert (''.join(urlfy(list('abc d e    ')))) == 'abc%20d%20e'
```

> [!INFO] See
> [[Cracking the coding interview]] 1.3
> [[Coding tasks]]
