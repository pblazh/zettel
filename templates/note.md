<%*
  let title = tp.file.title
  
  tp.frontmatter.aliases = [`"${title}"`]
  
  let modTitle = title.split(' ').map((w) => w.trim().replace(/[^A-z0-9-_]/,'')).filter(Boolean).join('-').toLowerCase()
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
