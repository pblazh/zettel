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
rate: +
authors: 
    - Unknown
pub_date: 0000.00.00
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - article
---
# <% tp.file.title %>
> Author: Unknown

Content

> [!INFO] See
> [Reading list](reading-list.md)