<%*
  let title = tp.file.title
  let fullName = title.split(' ').map((w) => w.trim().replace(/[^A-z0-9-_]/,'')).filter(Boolean)
  let shortName = fullName.length === 1 ? fullName : [fullName[0], fullName[fullName.length - 1]] 
  let modTitle = shortName.reverse().join('-').toLowerCase()
  tp.frontmatter.aliases = tp.user.author_aliases(tp.file.title).map((a) => `"${a}"`).join(', ')
  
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

## Books

```dataview
LIST FROM #book or #article 
WHERE any(this.aliases, (a) => econtains(authors, a))
```

> [!INFO] See
> [Authors](authors.md)
