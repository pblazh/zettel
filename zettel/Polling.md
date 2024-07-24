---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 10:26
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
- Does not work with [round-robin-scheduling](round-robin-scheduling.md)

## SSE

[Glossary > SSE](glossary.md#SSE)

> [!INFO] See
> [programming](programming.md)
