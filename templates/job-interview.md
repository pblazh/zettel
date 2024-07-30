<%*
  let title = tp.file.title
  let modTitle = title.split(' ').map((w) => w.trim().replace(/[^A-z0-9-_]/,'')).filter(Boolean).join('-')
  let aliases = tp.user.permute(tp.file.title.split(' ')).toLowerCase()
  tp.frontmatter.aliases = [title].map(a => `"${a}"`).join(', ')
  
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
review: 1 day
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - note
  - job-interview
---

# <% tp.file.title %>

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
