---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Optimal Freelancing

You have a list of order for freelance with payment and a dead line. Calculate how much you can earn in 7 days.

## Solution

Sort orders by payment and then insert into schedule one by one placing them as late as possible to increase a possibility to insert something else.

```python
jobs = [
    { "deadline": 1, "payment": 1 },
    { "deadline": 2, "payment": 2 },
    { "deadline": 2, "payment": 1 }
  ]
  
def freelance(jobs):
    schedule = [0] * 7
    
    prioritized = sorted(
        jobs, 
        key = lambda job : job["payment"], 
        reverse=True
    )

    for job in prioritized:
        day = min(job["deadline"], len(schedule)) - 1
        
        while day >= 0:            
            if not schedule[day]:
                schedule[day] = job["payment"]
                break
            else:
                day -= 1

    return sum(schedule)
    
assert freelance(jobs) == 3
print('Done')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
