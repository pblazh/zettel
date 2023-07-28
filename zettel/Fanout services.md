---
created: 2022.08.17_06:57:30
updated: 2023.07.25_06:28:04
---

#note #CS #system-design

# Fanout services

There are two variants of a fanout service. Fanout on write and on read.

Imagine a system where you could write a message on a board of friends.

### 1. Fanout on write

Formate a message and deliver it to a storage of all friends. So when a friend visits their board the message is already there.

#### Pros:

- The board is loading fast as it is always up to date

#### Cons:

- If somebody has a lot of friends writing operation is resourceful even if most of the subscribers never visit their boards

### 2. Fanout on read

Another variant is to ask all friends for update when visit a board.

#### Pros:

- Writing a message is constant time no matter how many subscribers.

#### Cons:

- If somebody is subscribed on a lot of friends reading might be quite long.

> [!INFO] See
> [[System Design]]

