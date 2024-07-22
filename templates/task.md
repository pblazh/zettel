<%*
  let title = tp.file.title
  let modTitle = title.replace(/ /g, "-").toLowerCase()

  await tp.file.rename(modTitle)
_%>
---
created: <% tp.date.now("YYYY.MM.DD HH:mm") %>
updated: <% tp.date.now("YYYY.MM.DD HH:mm") %>
progress: TODO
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
> [[../zettel/coding-tasks]]