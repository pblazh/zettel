---
created: 2023.08.07_07:41:39
updated: 2023.08.07_07:46:59
progress: TODO
---

#coding-task

# Missing Numbers

You're given an unordered list of unique integers nums in the range `[1, n]`, where n represents the length of nums + 2. This means that two numbers in this range are missing from the list.

Write a function that takes in this list and returns a new list with the two missing numbers, sorted numerically.

If given `[1, 4, 3]` outputs `[2, 5]`, meaning the completed list should be `[1, 2, 3, 4, 5]`

#### Solution:

##### Brute force

Sort an array then iterate and look for a missed number.

##### Smart

Find a sum of missing numbers which is a sum a sum op full list - sum of given list. Then generate a list of possibly missed numbers, then iterate over an array and eliminate candidates.

```python
assert True
print('Done')
```

> [!INFO] See
> [[Coding tasks]]