<%*
  let title = tp.file.title
  let modTitle = title.split(' ').join('-').toLowerCase().replace(/[^A-z0-9-_]/,'')
  tp.frontmatter.aliases = [`"${title}"`]
  
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - note
---

# <% tp.file.title %>

> [!INFO] See
