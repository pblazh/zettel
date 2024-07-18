---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Best Seat

You walk into a theatre you're about to see a show in. The usher within the theatre walks you to your row and mentions you're allowed to sit anywhere within the given row. Naturally you'd like to sit in the seat that gives you the most space. You also would prefer this space to be evenly distributed on either side of you (e.g. if there are three empty seats in a row, you would prefer to sit in the middle of those three seats).

Given the theatre row represented as an integer array, return the seat index of where you should sit. Ones represent occupied seats and zeroes represent empty seats.

## Solution

Go through the row looking for a longest subarray of zeros the pick the middle.

```python
def pick_a_seat(seats):
    best_seat = -1
    best_gap = -1
    started_at = -1
    inside = False
    for i, seat in enumerate(seats):
        if inside and seat == 1:
            inside = False
            found_gap = i - 1 - started_at       
            
            if found_gap > best_gap:
                best_gap = found_gap
                best_seat = started_at + found_gap // 2
                    
        elif not inside and seat == 0:              
            inside = True
            started_at = i

    return  best_seat
assert pick_a_seat([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1]) == 9
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
