---
aliases: 
created: 2024.07.09 10:23
updated: 2024.07.17 07:37
tags: [note, tools, hint]
---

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
- `set fileviewer *.tar,*.tar.gz  tar -tvf %c` - custom file viewer

## Hints

### User commands

You can also create custom commands in `vifmrc`, e.g.:

`command df df -h %m 2> /dev/null`

`command diff vim -d %f %F`

### Total size of selected files

To get the total size of selected files change %s to %E in `vifmrc`, like so:

`set statusline=" %t%= %A %10u:%-7g %15E %20d "`

> [!INFO] See
> [Hints](Hints.md)
