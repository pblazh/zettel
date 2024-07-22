---
aliases: 
created: 2024.02.14 02:44
updated: 2024.07.22 12:27
tags: [note, network, docker, hint, devops]
---

# Docker network

If [docker](docker.md) containers are run on a separate network (not default "bridge") they have a [DNS](DNS) resolution by container name

```sh
docker network create my-net
docker container run --network my-net --name first -d nginx:alpine
docker container run --network my-net --name second -d nginx:alpine

docker container exec -it first   ping second
```

If start multiple containers on the same network with the same `--net-alias ALIAS` then when requesting alias [docker](docker.md) uses round-robin

```sh
docker network create my-net
docker container run --network my-net --net-alias both -d nginx:alpine
docker container run --network my-net --net-alias both -d nginx:alpine

docker run --network my-net -it --rm alpine  nslookup both
docker run --network my-net -it --rm alpine  ping both
```
> [!INFO] See
> [docker](docker.md)
