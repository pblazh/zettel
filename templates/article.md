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