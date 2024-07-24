<%*
  let title = tp.file.title
  let modTitle = title.split(' ').reverse().join('-').toLowerCase()
  let aliases = tp.user.permute(tp.file.title.split(' '))
  tp.frontmatter.aliases = aliases.map(a => `"${a.join(' ')}"`).join(', ')
  
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - author
---

# <% tp.file.title %>

> [!INFO] See
> [Authors](authors.md)
