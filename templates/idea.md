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
  - idea
---

# <% tp.file.title %>
Brief description


## Downsides of existing solutions
- First

## More
Continuation

> [!INFO] See
> [[../zettel/ideas]]