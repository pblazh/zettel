---
created: 2024.07.24 09:34
updated: 2024.07.24 09:34
aliases: ["Facebook.inc"]
tags:
  - author
---

# Facebook.inc

## Books

```dataview
LIST FROM #book or #article 
WHERE any(this.aliases, (a) => econtains(authors, a))
```

> [!INFO] See
> [Authors](authors.md)
