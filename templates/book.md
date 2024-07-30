<%*
  let title = tp.file.title
  
  tp.frontmatter.aliases = [`"${title}"`]
  
  let modTitle = title.split(' ').map((w) => w.trim().replace(/[^A-z0-9-_]/,'')).filter(Boolean).join('-').toLowerCase()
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