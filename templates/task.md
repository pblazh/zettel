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