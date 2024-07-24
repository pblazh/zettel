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
review: 1 day
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - note
  - job-interview
---

# <% tp.file.title %>

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
