---
aliases: 
created: 2023.11.11 11:01
updated: 2024.07.17 07:37
tags: [note, hint]
---

# SSH tunnel

middle$: sudo ssh -N REMOTE_USER@REMOTE_HOST -L 2113:localhost:22

workstation$: sudo ssh -N -L 2222:localhost:2113 MIDDLE_USER@ MIDDLE_HOST

workstation$: ssh -p 2222 REMOTE_USER@127.0.0.1

-------------

middle$ : sudo ssh -g -N REMOTE_USER@REMOTE_HOST -L 2113:localhost:22

workstation$: ssh -p 2113 REMOTE_USER@MIDDLE_HOST

> [!INFO] See
> [Hints](Hints.md)
