<%*
  let title = tp.file.title
  let modTitle = title.replace(/ /g, "-").toLowerCase()

  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
read: false
rate: +
author: Unknown
pub_date: 0000.00.00
tags:
  - article
---
# <% tp.file.title %>
> Author: Unknown

Content

> [!INFO] See
> [[../zettel/reading-list]]