---
aliases: 
created: 2023.11.11 11:01
updated: 2024.09.01 10:36
tags: [note, hint, vim]
---

# Vim

## Navigation

- **gj** - down a visual line
- **0** - begin of line
- **^** - first nonblank character
- **$** - end of line
- **w** - next word
- **W** - next BIG word
- **b** - begining of a word
- **e** - end of a word
- **G** - end of a file
- **gg** - begining of a file
- **Ctrl-f** - page forward
- **Ctrl-b** - page backward
- **Ctrl-d** - half page down
- **Ctrl-u** - half page up
- **h**
- **M**
- **l**
- **%** - jump to a closing bracket (plugin "matchit.vim" to use it with html, etc)
- **{** - previous paragraph
- **50%** - move to the middle of the text.
- **50G** - move the cursor on 50th line.

## Marks

- **ma** - create mark "a"
- **'a** - jump to line with mark "a"
- **\`a** - jump to a mark "a"
- **''** - jump to a last visited place
- **:marks** - shows all the existing marks

## Editing

- **cw** - change a word
- **R** - replace
- **J** - join lines
- **gv** - hilight same lines again after Ctrl-v
- **ciW** = change inner word.
- **ci"** = change inner between ".."
- **ci(** = change text between ( .. )
- **ci<** = change text between < .. > (needs set matchpairs+=<:> in vimrc)
- **dit** = delete inside "tag"

## Serarch

- **\*** - search forward the term under cursor
- **#** - search backward the term under cursor
- **/** - search forward
- **?** - search backward
- **fX** - next X in the current string
- **tX** - before next X in the current string i.g. **dt)** delete until next **)**
- **;** - search again previous "f" search
- **:vimgrep /pattern/ file** search for pattern in a file
- **:vimgrep /pattern/ `file -t -iname '*.md'`** search for pattern in files
- **:copen** open the quickfix list with the search results

## Windows

- **Ctrl+w s** - Split windows
- **Ctrl+w v** - Split windows vertically
- **Ctrl-w \_** - maximize split vertically
- **Ctrl-w |** - maximize split horizontally
- **Ctrl+w =** - resizes splits so they are all roughly the same size
- **Ctrl+w o** - only. closes the other splits
- **Ctrl+w c** - close window
- **Ctrl+w q** - Quit a window
- **Ctrl+w w** - switch between windows
- **Ctrl+w p** - previous window
- **Ctrl+w {H,J,K,L}** - move window
- **Ctrl+w {h,j,k,l}** - go to window

## Registers

- **\"ay** - copy into the register "a"
- **\"ap** - paste from register "a"
- **\"\*yy** - скопировать строку в буфер обмена текущего выделения, которую потом можно будет вставить в других приложениях по нажатию на колесико мыши.
- **\"+yy** - скопировать строку в буфер обмена, которую потом можно будет вставить в других - приложениях по нажатию на Ctrl+V.
- **\"** - the unnamed register, containing the text of the last delete or yank
- **%** - the current file name
- **#** - the alternate file name
- **\*** - the clipboard contents (X11: primary selection)
- **\+** - the clipboard contents
- **/** - the last search pattern
- **:** - the last command-line
- **.** - the last inserted text
- **\-** - the last small (less than a line) delete
- **=5\*5** insert 25 into text (mini-calculator)
- **"0p** - paste last yanked text
- **"_d** - delete wihout puting in the default register

## Buffers

- **:ls** - shows list of buffers.
- **:b file_name** - switch to buffer *file_name*
- **:bd** - delete buffer
- **:b#** - switch to a previous buffer
- **:bn** - next buffer
- **:wall** - write all

## Folds

- **zf** - create a new fold
- **zd** - remove a fold under the cursor
- **zD** - remove a folds recursively under the cursor.

## Macros

- **qa** - start recording a macro into register *a*
- **q** - end recording
- **@a** - play macros from register *a*
- **@@** - play again

## Commands

- **:shell** - Drop to a shell as a subprocess of Vim. Good for interactive commands.
- **q/** - open search window
- **q:** - open command window

## Diff

- **:vsplit diff FILE** = compare current file with FILE
- **:diffget** = do in the normal mode
- **:diffput** = dp in the normal mode
- **:diffupdate**

# Vim TODO

Сборка C/C++ программ средствами make

- **:cc [line]** - показать ошибку. Если указан параметр line, то отображается строка line.
- **:cn[ext]** - отображает следующую ошибку.
- **:cN[ext]** или :cp[revious] - отображает предыдущую ошибку.
- **:cr[ewind]** или :cfir[st] - отображает первую строку вывода make.
- **:cla[st]** - отображает последнюю строку вывода make.
- **:cl[ist] [from][,[to]]** - отображает список ошибок.
- **:cl[ist]! [from][,[to]]** - отображает список всех ошибок, а не только тех, которые подходят под шаблон.
- **:cwindow \[height\]** или **:copen \[height\]** - открывает окно с выводом make'a.
- **:cclose** - закрывает окно, открытое командой **:copen**.
- **:make** - запускает процесс

```
" Vimscript file settings ---------------------- {{{
augroup filetype_vim autocmd! autocmd FileType vim setlocal foldmethod=marker augroup END
" }}}
```

digraph

Ctrl+K {char1} {char2}. Например для того, чтобы набрать © нужно нажатьCtrl+KCo

Список диграфов можно посмотреть, введя :digraphs

gi - Go to last edited location (very useful if you performed some searching and than want go back to edit)

{ / } jump to next paragraph.

'. jump back to last edited line.

g; jump back to last edited position.

## explorer

--------
- **-**: The most useful: Change to upper directory (cd ..)
- **mf**: Mark a file
- **D**: Delete marked files or the file the cursor is on, if nothing ismarked.
- **R**: Rename the file the cursor is on.
- **d**: Create a new directory in the current directory
- **%**: Create a new file in the current directory

## Tree-sitter

- **:Inspect** - inspect symbol under the cursor

## External command

- **:r !cmd** - read output of the cmd and paste in place of cursor
- **:w !cmd** - write current buffer into the cmd

## Tips

Enumerate lines

- Insert 1 in the beginning of lines
- go to the second line
- block select 1s
- press `g Ctrl<a>`

> [!INFO] See
> [hints](hints.md)
