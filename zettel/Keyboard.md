---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task]
---

# Keyboard

Each day, to enter their building, employees of an e-commerce company have to type a string of numbers into a console using a 3 × 3 numeric keypad. Every day, the numbers on the keypad are mixed up.Use the following rules to calculate the total amount of time it takes to type a string:It takes 0 seconds to move their finger to the first key, and it takes 0 seconds to press the key where their finger is located any number of times.They can move their finger from one location to any adjacent key in one second. Adjacent keys include those on a diagonal.Moving to a non-adjacent key is done as a series of moves to adjacent keys.

Complete the function entryTime in the editor below.entryTime has the following parameter(s):string s: the string to type string keypad: a string of 9 digits where each group of 3 digits represents a row on the keypad of the day, in orderReturns:int : integer denoting the minimum amount of time it takes to type the string s.

## Example

```
STDIN          Function Parameters
-----          -------------------
423692    →    string s = "423692"
923857614 →    string keypad = "923857614"

OUTPUT
-----
8
```

## Solution

Distance between keys is equal which is more distance over x or over y

```python
from collections import namedtuple
Pos = namedtuple('Pos', 'x y')

def get_position(keyboard, s):
    n = keyboard.find(s)
    return Pos(n % 3, n // 3)

def get_distance(a, b):
    dx = abs(a.x - b.x)
    dy = abs(a.y - b.y)
    return max(dx, dy)

def input_time(path, keyboard):
    if len(path) == 0:
        return 0

    t = 0
    last_position = get_position(keyboard, path[0])
    for key in path[1:]:
        next_position = get_position(keyboard, key)
        t += get_distance(last_position, next_position)

        last_position = next_position

    return t

assert input_time('423692', '923857614') == 8
print('Done\n')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
