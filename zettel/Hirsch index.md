---
aliases: 
created: 2023.08.25 08:54
progress: FOLLOW
updated: 2024.07.17 07:37
tags: [coding-task, sorting]
---

# Hirsch index

Given a list of articles and number of quotes on that article calculate the Hirsch index. Which is the maximum number where there are at that many articles witch are quoted at least that many times.

ie.

`3, 0, 6, 1, 5 -> 3` because there are `3` articles `3, 6, 5` whose value at least `3`

## Solution

Sort indexes. After that we know that maximum possible index is the first of indexes and the minimum index is 1.

Then we advance in list and on each step minimum index is the position in list and maximum is a value in list at the current position.

When minimum equals maximum we found it.

```python
def hirsch(articles):
    indexes = sorted(articles, key=lambda x:-x)

    maximum = indexes[0]
    minimum = 0

    while minimum < len(indexes):
        maximum = min(maximum, indexes[minimum]) 
        minimum += 1

        if maximum <= minimum:
            break

    return maximum


index = hirsch((3, 0 , 6, 1, 5))
assert index == 3
print('Done')
```

PS. Here could be used a [Counting sort](Counting%20sort.md) because the maximum meaningful value here is a length of the list as Hirsch index can not be bigger than the length of the list. If done so complexity will be `O(n)` instead of `O(n log n)`

# Follow up

Do the same but for stream when numbers appears one by one and on each step we have to calculate index.

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
