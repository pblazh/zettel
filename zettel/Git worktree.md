---
aliases: 
created: 2023.12.28 07:09
updated: 2024.07.17 07:37
tags: [note, hint, git]
---

# Git worktree

When you clone a git repository it consissts of two things: **.git** which is a repository itself and rest of files which is called a **worktree**.

What you could do instead is:

```sh
git clone --bare git://some-remote-repo bare
cd bare
git add worktree one
git add worktree two
```

Then you could have different current commit in every workspace so you could develop features in parallel.

Also:

- **git worktree remove** - remove a worktree

> [!INFO] See
> [Hints](Hints.md)
