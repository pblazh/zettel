---
aliases: 
created: 2023.11.11 11:01
updated: 2024.07.22 12:49
tags: [note, hint, mutt, use, to, or]
---

# Mutt

# config

pipe_decode= true

set alias_file="~/.muttalias"

set reverse_alias names from my own address book, if they exist

set implicit_autoview

auto_view text/html application/x-pgp-message

set mailcap_path="~/.mailcap"

bind generic L bottom-page the bottom,

bind generic M middle-page # middle

bind generic H top-page # top of the screen

bind index [ previous-unread the previous unread message in the list

bind index ] next-unread the next unread message.

macro index ,a 's=archive \r'

# mailcap

application/msword; antiword %s ; copiousoutput

// doesn't include antiword, try the application wvText instead, which

# try

set arrow_cursor

# ideas

- / /query sqlite and populate it from goobook
set query_command="lbdb' '%s'"
- See %M in $index_format. For example, you could use "%?M?(#%03M)&(%4l)?" in $index_format to optionally display the number of hidden messages if the thread is collapsed.



> [!INFO] See
> [hints](hints.md)
