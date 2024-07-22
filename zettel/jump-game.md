---
aliases: 
created: 2024.06.06 06:53
updated: 2024.07.17 07:37
progress: FOLLOW
tags: [coding-task]
---

# Jump Game
---
created: 2024.07.22 12:38
updated: 2024.07.22 12:38
tags:
  - note
---

# Jump Game

> [!INFO] See

You are given an integer array `nums`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position.

Return `true` _if you can reach the last index, or_ `false` _otherwise_.

**Example 1:**

**Input:** nums = [2,3,1,1,4]
**Output:** true
**Explanation:** Jump 1 step from index 0 to 1, then 3 steps to the last index.

**Example 2:**

**Input:** nums = [3,2,1,0,4]
**Output:** false
**Explanation:** You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index.

## Solution

The function iterates through the array from right to left, updating the last reachable index based on the current element's jump length. If the last reachable index becomes 0, it returns true; otherwise, false.

```C
bool canJump(int* nums, int numsSize) {
    int last = numsSize - 1;

    for (int i = 1; i < numsSize; i++) {
        int idx = numsSize - i - 1;
        if (nums[idx] >= last - idx)
            last = idx;
    }
    return last == 0;
}
```

> [!INFO] See
> [coding-tasks](coding-tasks.md)
