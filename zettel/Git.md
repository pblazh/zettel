---
aliases: 
created: 2023.12.20 06:47
updated: 2024.07.21 07:56
tags: [note, hint, git]
---

# Git

## Config

- **git config --global user.name "John Doe"**
- **git config --global user.email johndoe@example.com**
- **git config --global core.editor vim**
- **.git/info/exclude** - local version of a .gitignore
- **git config --global alias.co checkout** - create alias
- **git config --global alias.visual !gitk** - run shell command
- **git config --global core.excludesfile ~/.gitignore** - add a global ignore file

## Remote

- **git clone git://…** - cloning
- **git remote -v** - show remotes
- **git remote show *REMOTE-NAME*** - fetch and show info about remote-name
- **git remote add remote-name git://…** - add remote with a name remote-name
- **git fetch *REMOTE-NAME*** - fetch from a remote-name
- **git push *REMOTE-NAME BRANCH-NAME***
- **git remote rename OLD NEW**
- **git remote rm REMOTE-NAME**

## Status

- **git log \[-p --graph -2 --since=2.weeks --since=2015-05-30 --grep 'in message' \]** - show diffs, show ASCII graph, with a depth 2
- **git log -Sfunction_name** - search commit where function_name was introduced
- **git status -s** = --short
- **git diff** - To see what you’ve changed but not yet staged
- **git diff --staged** - This command compares your staged changes to your last commit
- **git difftool** - see diff in vimdiff
- **git blame FILENAME** - show the author of an each line

## Tagging

- **git tag** - list all tags
- **git tag *TAG* *REVISION*** - lightweight tag
- **git tag -a TAG -m MESSAGE** - annotated tag
- **git push origin *TAGNAME*** - push tag

## Pull

- **git pull --rebase** - pull and reabase in case of conflict with remote

## Commiting

- **git add FILE**
- **git commit [-v -a -m]** - verbose, add all, message

## Undo

- **git reset HEAD FILENAME…** - unstage file
- **git checkout -- FILENAME…** - revert file to a commited state = **git checkout HEAD FILEPATH…**

## Branches

- **git branch -vv** - show list of branches
- **git branch branch-name** - create branch
- **git checkout branch-name** - switch to a branch
- **git checkout -b branch-name** - Create and switched to a new branch
- **git merge branch-name** - merge current branch with a branch-name
- **git branch -d branch-name** - delete a branch
- **git mergetool**
- **git checkout -b FIX origin/FIX** - create branch FIX and fetch data for ir from an origin
- **git push origin FIX** - push branch into a server
- **git push origin --delete FIX** - delete remote branch
- **git push origin -u FIX** - push and update origin
- **git rebase master** - rebase

## Bisect

- **git bisect start**
- **git bisect good**
- **git bisect bad**
- **git bisect reset**

## Worktree

- **git worktree add ../folder main** Create a work-tree copy of the current repo in the **folder** pointing to the **main** branch
- **git worktree remove ../folder main** Remove a work-tree folder
- **git worktree list** List all work trees

> [!INFO] See
> [Hints](Hints.md)
