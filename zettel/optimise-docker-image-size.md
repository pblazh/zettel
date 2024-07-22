---
aliases: 
created: 2023.11.14 10:34
updated: 2024.07.22 12:52
tags: [note, hint, docker, devops]
---

# Optimise docker image size

To be sure that [docker](docker.md) image contains only needed files detect big files not excluded by `.dockerignore`

```sh
rg -uuu --ignore-file .dockerignore --files --sort path . | xargs ls -lh | awk '{print $5,$9}' | sort -hrk 1 | head -n 20
```

> [!INFO] See
> [hints](hints.md)
