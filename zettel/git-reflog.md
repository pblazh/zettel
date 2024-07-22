---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 12:31
tags: [note, programming, hint, git]
---

# Git reflog

To go back in time in [git](git.md) even if changes were committed.

```bash
git reflog
git reset --hard HEAD@{offset of your choice}
```

> [!INFO] See
> [programming](programming.md)
> [hints](hints.md)
