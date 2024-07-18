---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, programming, hint, git]
---

# Git reflog

To go back in time in [Git](Git.md) even if changes were committed.

```bash
git reflog
git reset --hard HEAD@{offset of your choice}
```

> [!INFO] See
> [Programming](Programming.md)
> [Hints](Hints.md)
