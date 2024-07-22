---
aliases: 
created: 2024.02.16 02:56
updated: 2024.07.22 12:27
tags: [note, docker, hint, devops]
---

# Docker volumes

You can put a *VOLUME* instruction into a [Dockerfile](docker.md) to store data permanently

```Dockerfile
VOLUME /var/lib/mysql
```

## Named volumes

Give volume a name

```sh
docker run -v mysql-db:/var/lib/mysql mysql
```

## Bind mount

If instead of a name you give a full path it'll mount that location to the container

```sh
docker run -v /tmp/mysql-db:/var/lib/mysql mysql
```



> [!INFO] See
> [docker](docker.md)
