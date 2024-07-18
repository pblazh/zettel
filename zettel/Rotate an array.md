---
aliases: 
created: 2024.06.05 06:26
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Rotate an array

Rotate an array on a given value. ie:

```
1, 2, 3, 4, 5 ->  3, 4, 5, 1, 2
```

## Solution

- First reverse the whole array
```
1, 2, 3, 4, 5 -> 5,  4, 3, 2, 1
```
- The reverse it back, but ich part separate
```
5, 4, 3,| 2, 1 -> 3, 4, 5,| 2, 1 
3, 4, 5,| 2, 1 -> 3, 4, 5,| 1, 2 
```

```C
void reverse(int *nums, int left, int right) {
  int tmp;
  while (left < right) {
    tmp = nums[left];
    nums[left] = nums[right];
    nums[right] = tmp;
    left++;
    right--;
  }
}

void rotate(int *nums, int numsSize, int k) {
  k %= numsSize;
  reverse(nums, 0, numsSize - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, numsSize - 1);
}
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
