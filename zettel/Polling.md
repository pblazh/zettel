---
created: 2022.08.17_06:57:30
updated: 2023.07.29_08:03:29
---

#note #programming #network

# Polling

Technics used to update data on a page without using full duplex protocols

## Poling

Just fetch the data with some interval

## Long Poling

Client opens a connection.

Server wait until some event and only then send to a client and close the connection.

As soon as connection closed the client open it again.

### Cons:

- There is no way to detect if client is disconnected
- Does not work with [[Round-robin scheduling]]

## SSE

[[Glossary#SSE]]

> [!INFO] See
> [[Programming]]