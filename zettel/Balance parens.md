---
aliases: 
created: 2023.07.28 08:32
progress: DONE
updated: 2024.07.17 07:37
tags: [coding-task, stack, string]
---

# Balance parens

## Solution

Use stack to put there when `(` and pop when `)`

```C
#include "stdio.h"

#define LPR '('
#define RPR ')'
#define EOL '\n'

char parens[255];
unsigned short cnt = 0;

int previous(char c) { return parens[cnt - 1] == c; }

int main() {
  unsigned int line = 0;
  unsigned int column = 0;

  int c;
  while (1) {
    line++;
    while ((c = getchar()) != EOL) {
      column++;
      switch (c) {
      case EOF:
        return 0;
      case LPR:
        parens[cnt++] = c;
        break;
      case RPR:
        if (cnt < 1 || !previous(LPR)) {
          printf("Extra right parens at line %d column %d\n", line, column);
        } else {
          cnt--;
        }
        break;
      }
    }

    if (cnt > 1) {
      printf("%d many opening parens at line %d\n", cnt - 1, line);
      continue;
    }
    column = 0;
  }
}
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
