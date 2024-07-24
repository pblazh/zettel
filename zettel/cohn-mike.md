---
created: 2024.07.05 08:46
updated: 2024.07.24 09:31
aliases:
  - Mike Cohn
tags: [author]
---

# Cohn Mike

## Books

```dataview
LIST FROM #book or #article 
WHERE any(this.aliases, (a) => econtains(authors, a))
```
> [!INFO] See
> [Authors](authors.md)

```dataview
LIST from #article  
where author
```
