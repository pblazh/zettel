<%*
  let title = tp.file.title
  let modTitle = title.split(' ').join('-').toLowerCase()
  let aliases = tp.user.permute(tp.file.title.split(' '))
  tp.frontmatter.aliases = [title].map(a => `"${a}"`).join(', ')
  
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
read: false
current: false
top: false
page: 0
pages: 0
rate: +
authors: 
    - Unknown
published: 0000.00.00
ISBN: Unknown
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - book
---

# <% tp.file.title %>
> Author: Unknown

> [!INFO] See
> [Reading list](reading-list.md)