<%*
  let title = tp.file.title
  let modTitle = title.replace(/ /g, "-").toLowerCase()

  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
tags:
  - note
  - job-interview
---

# <% tp.file.title %>

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
