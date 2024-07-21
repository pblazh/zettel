---
aliases: 
created: 2024.06.05 09:00
updated: 2024.07.21 09:31
progress: DONE
tags: [coding-task]
---

# Best buy

You are given an array `prices` where `prices[i]` is the price of a given stock on the `ith` day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return _the maximum profit you can achieve from this transaction_. If you cannot achieve any profit, return `0`.

**Example 1:**

**Input:** prices = [7,1,5,3,6,4]
**Output:** 5

## Solution

Iterate over days and

- remember passed minimum
- calculate profit if you sell that day
- remember the best profit so far

```C
int maxProfit(int *prices, int pricesSize) {
  int min = 9999;
  int best = 0;

  for (int i = 0; i < pricesSize; i++) {
    if (prices[i] < min) {
      min = prices[i];
    }

    int profit = prices[i] - min;
    if (profit > best) {
      best = profit;
    }
  }
  return best;
}
```

If you can by and sell multiple times it's much easier.

```C
int maxProfit(int* prices, int pricesSize) {
    int money = 0;

    if (pricesSize < 2)
        return 0;

    for (int i = 1; i < pricesSize; i++) {
        int diff = prices[i] - prices[i - 1];
        if (diff > 0)
            money += diff;
    }
    return money;
}
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
