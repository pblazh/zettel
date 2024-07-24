---
created: 2024.07.24 09:33
updated: 2024.07.24 09:34
aliases: ["Google.inc"]
tags:
  - author
---

# Google.inc

## Books

```dataview
LIST FROM #book or #article 
WHERE any(this.aliases, (a) => econtains(authors, a))
```

> [!INFO] See
> [Authors](authors.md)
