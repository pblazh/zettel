---
aliases: 
created: 2024.06.14 05:03
updated: 2024.07.17 07:37
progress: TODO
tags: [coding-task]
---

# Gas Station

There are `n` gas stations along a circular route, where the amount of gas at the `ith` station is `gas[i]`.

You have a car with an unlimited gas tank and it costs `cost[i]` of gas to travel from the `ith` station to its next `(i + 1)th` station. You begin the journey with an empty tank at one of the gas stations.

Given two integer arrays `gas` and `cost`, return _the starting gas station's index if you can travel around the circuit once in the clockwise direction, otherwise return_ `-1`. If there exists a solution, it is **guaranteed** to be **unique**

**Example 1:**

**Input:** gas = [1,2,3,4,5], cost = [3,4,5,1,2]
**Output:** 3
**Explanation:**
Start at station 3 (index 3) and fill up with 4 unit of gas. Your tank = 0 + 4 = 4
Travel to station 4. Your tank = 4 - 1 + 5 = 8
Travel to station 0. Your tank = 8 - 2 + 1 = 7
Travel to station 1. Your tank = 7 - 3 + 2 = 6
Travel to station 2. Your tank = 6 - 4 + 3 = 5
Travel to station 3. The cost is 5. Your gas is just enough to travel back to station 3.
Therefore, return 3 as the starting index.

## Brute force solution

Start from a random station and move forward recalculating the tank at each step. When failed start from station `n+1`. Complexity is `O(n^2)`

## Smart solution

When we started at `n` with `+N` liter of gas and run out of gas on a station `m` it means that if we started at `n+1` we'll have `N` liter of gas less so there is no way this attempt is successful. The same is true about `n + 2` and so on until `m` . So we should continue checking form station `m + 1`

```C
int canCompleteCircuit(int* gas, int gasSize, int* cost, int costSize) {
    for (int i = 0; i < gasSize; i++) {
        if (gas[i] < cost[i]) continue;

        int tank = gas[i];
        int next = i;
        while (tank >= cost[next]) {
            tank -= cost[next];
            next = (next + 1) % gasSize;
            tank += gas[next];
            if (next == i) return i;
        };

        if (next < i) return -1;
        if (next >= 0) i = next;
    }
    return -1;
}
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
