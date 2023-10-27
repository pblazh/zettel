---
created: 2023.10.27_10:27:46
updated: 2023.10.27_10:27:46
---
#note #hint #docker

# Docker

- **docker system prune** - clear everything
- **docker start -a *CONTAINER_ID*** - start a container and attach a terminal to it
- **docker log *CONTAINER_ID*** - output logs from the running container
- **docker stop *CONTAINER_ID*** - sends a SIGTERM signal to a primary process and if not stopped sends SIGKILL
- **docker kill *CONTAINER_ID*** - sends a SIGKILL signal to a primary process
- **docker exec -it *CONTAINER_ID* sh** - runs the shell inside a container
- **docker commit *CONTAINER_ID*** - create an image from the container

> [!INFO] See
> [[Hints]]