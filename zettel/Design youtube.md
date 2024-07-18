---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design-task]
---

# Design youtube

## Server

- Video could be split into chunks to encode them separately.
- Audio, Thumbnails could also be processed separately.

### Cost optimisation

- Only the most popular videos are served from the CDN
- Some videos could be only popular in certain regions

## Client

Video could be split and sent in chunks by a client. To fast re-upload in case of network failure

> [!INFO] See
> [System Design](System%20Design.md)
