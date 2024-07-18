---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, programming, network]
---

# Polling

Technics used to update data on a page without using full duplex protocols

## Poling

Just fetch the data with some interval

## Long Poling

Client opens a connection.

Server wait until some event and only then send to a client and close the connection.

As soon as connection closed the client open it again.

### Cons

- There is no way to detect if client is disconnected
- Does not work with [Round-robin scheduling](Round-robin%20scheduling.md)

## SSE

[Glossary > SSE](Glossary#SSE)

> [!INFO] See
> [Programming](Programming.md)
