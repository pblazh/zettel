---
created: 2023.10.27 02:01
updated: 2024.02.17 09:23
---

#note #hint #docker

# Docker

- **docker system prune** - clear everything
- **docker stop *CONTAINER_ID*** - sends a SIGTERM signal to a primary process and if not stopped sends SIGKILL
- **docker kill *CONTAINER_ID*** - sends a SIGKILL signal to a primary process
- **docker commit *CONTAINER_ID*** - create an image from the container
- **docker container --help**
    - **docker container ls** - list containers
    - **docker container stop *ID*** - stop a container with *id*
    - **docker container logs -f *ID*** - follow and see logs in a container with *id*
    - **docker container top *ID*** - see top output in a container with *id*
    - **docker container run -e *KEY=value*…** - pass an env variable*
    - **docker container start -ai *CONTAINER_ID*** - start a container and attach a terminal to it
    - **docker container exec -it *CONTAINER_ID* sh** - runs the shell inside a container
- **docker network --help**
    - **docker network ls** - list networks
    - **docker network inspect *NAME*** - inspect a network
    - **docker network create *NAME*** - create a new network
    - **docker network rm *NAME*** - remove the *NAME* network
    - **docker network connect *NETWORK* *CONTAINER*** - connect a container to a new network
- **docker image --help**
    - **docker image ls** - list image
    - **docker image push *NAME*** - push docker image into the dockerhub
- **docker tag --help**
    - **docker tag *IMAGE* *TAG*** - tag image
- **docker history --help**
    - **docker history *NAME*** - show layers of the image
- **docker volume --help**
    - **docker volume create *NAME*** - create a named volue volume
    - **docker volume ls** - list volumes
- **docker compose --help**
    - **docker compose up**
    - **docker compose down --rmi local** - down and remove images
    - **docker compose logs**

> [!INFO] See
> [[Hints]]
