---
created: 2024.07.09 10:23
updated: 2024.07.09 11:22
---

#note #tools #hint

# ViFM

Vifm is a file manager with curses interface, which provides Vim-like environment for managing objects within file systems, extended with some useful ideas from mutt.

If you use vi, Vifm gives you complete keyboard control over your files without having to learn a new set of commands.

## keys

- `Tab` or `Ctrl-I` or `Shift-Tab` - autocomplete
- `cw` - rename file
- `cl` - change symlink
- `cg` - change group
- `co` - change owner
- `cp` - change permissions
- `Control-g` - display file info
- `gf` - follow symlink
- `ga` - recalculate size

## commands

- `:!gimp %c` - open file under cursor with gimp
- `:copy` - copy current file or selected files from active pane to inactive pane, fails on conflict
- `:move!` - copy current file or selected files from active pane to inactive pane
- `:delete` - move to thrash
- `:delete! &` - erase in background

## configuration

- `set incsearch` - incremental search
- `set filetype *.html,*.htm links, lynx - open html with links or lynx in console
- `set filextype *.html,*.htm firefox` - open html with Firefox in graphical environment

> [!INFO] See
> [[Hints]]
