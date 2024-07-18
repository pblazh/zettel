---
aliases: 
created: 2024.06.07 08:35
updated: 2024.07.17 07:37
progress: DONE
tags: [coding-task]
---

# Roman to Integer

Convert roman number into arabic.

## Solution

To convert roman to arabic go back to force and add if number is bigger and subtract is smaller then previous.

```C
char *ROMAN = "IVXLCDM";
int ARABIC[] = {1, 5, 10, 50, 100, 500, 1000};

int to_arabic(char c) {
  char *roman = strchr(ROMAN, c);
  return ARABIC[(roman - ROMAN)];
}

int romanToInt(char *s) {
  int len = strlen(s);

  if (len == 0) return 0;

  int prev = to_arabic(s[len - 1]);
  int sum = prev;

  int diff = 1;
  while (diff < len) {
    int arabic = to_arabic(s[len - 1 - diff]);
    if (arabic >= prev) {
      sum += arabic;
    } else {
      sum -= arabic;
    }
    prev = arabic;
    diff++;
  }
  return sum;
}
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
