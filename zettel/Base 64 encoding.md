---
aliases: 
created: 2024.07.10 09:39
updated: 2024.07.17 07:37
tags: [note, programming]
---

# Base 64 encoding

Base64 encoding is a method of encoding binary data into ASCII characters for transmission over text-based protocols such as email or storing data in a text format.

Input is read in 6-bit chunks, then each chunk is mapped on 64 unique characters alphabet.

As 8bit data encoded using 6bit chunks, there could be a situation when there is an empty space left. In some cases it's padded with **=** character.

There is also [Base 32 encoding](Base%2032%20encoding) which is case incentive version of [Base 64 encoding](Base%2064%20encoding.md)

> [!INFO] See
