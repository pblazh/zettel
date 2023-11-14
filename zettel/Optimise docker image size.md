---
created: 2023.11.14 10:34
updated: 2023.11.14 10:35
---

#note #hint #docker

# Optimise docker image size

Detect big files not excluded by `.dockerignore`

```sh
rg -uuu --ignore-file .dockerignore --files --sort path . | xargs ls -lh | awk '{print $5,$9}' | sort -hrk 1 | head -n 20
```

> [!INFO] See
> [[Hints]]
