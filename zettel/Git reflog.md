---
created: 2023.08.14_09:54:54
updated: 2023.08.14_09:59:03
---

#note #programming #hint #git

# Git reflog

To go back in time in [[Git]] even if changes were committed.

```bash
git reflog
git reset --hard HEAD@{offset of your choice}
```

> [!INFO] See
> [[Programming]]
> [[Hints]]