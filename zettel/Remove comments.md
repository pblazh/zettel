---
aliases: 
progress: DONE
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [coding-task, string]
---

# Remove comments

Remove one line and multi line comments from the file.

## Solution

Read by symbol and use a state machine.

```c
#include "stdio.h"

/* some comment
 * multiline
 */

#define SLASH '/'
#define STAR '*'
#define EOL '\n'

enum states {
    OUTSIDE, 
    FIRST_SLASH, 
    IN_ONELINER, 
    IN_MULTILINER, 
    FIRST_STAR, 
    LAST_STAR
};

int main(){
    int c; // and online
    int state = OUTSIDE;
    while((c = getchar()) != EOF){
        // One line comments
        if(state == OUTSIDE && c == SLASH){
           state = FIRST_SLASH;
        }

        else if(state == FIRST_SLASH && c == SLASH){
           state = IN_ONELINER;
        }

        // Multi line comments
        else if(state == FIRST_SLASH && c == STAR){
           state = IN_MULTILINER;
        }

        else if(state == FIRST_SLASH && c != SLASH){
           state = OUTSIDE;
           printf("%c", SLASH);
        }

        else if(state == IN_ONELINER && c == EOL){
           state = OUTSIDE;
        }

        // Multi line comments
        else if(state == IN_MULTILINER && c == STAR){
           state = LAST_STAR;
        }

        else if(state == LAST_STAR && c == SLASH){
           state = OUTSIDE;
        }

        else if(state == LAST_STAR && c != SLASH){
           state = IN_MULTILINER;
           printf("%c", STAR);
        }

        if(state == OUTSIDE){
            printf("%c", c);
        }
    } // and more */
}
```

> [!INFO] See
> See [Coding tasks](Coding%20tasks.md)
