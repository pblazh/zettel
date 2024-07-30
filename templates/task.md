<%*
  let title = tp.file.title
  
  tp.frontmatter.aliases = [`"${title}"`]
  
  let modTitle = title.split(' ').map((w) => w.trim().replace(/[^A-z0-9-_]/,'')).filter(Boolean).join('-').toLowerCase()
  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
progress: TODO
aliases: [<% tp.frontmatter.aliases %>]
tags:
  - coding-task
---

# {{title}}
Task description

#### Solution:
Solution description

```python
assert True
print('Done')
```

> [!INFO] See
> [coding-tasks](coding-tasks.md)