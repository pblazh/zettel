---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, algorithm]
---

# Round-robin scheduling

The purpose is schedule equally some resource for multiple consumers.

For example for time-sharing processes time is divided in quants, and all the consumers are put into a queue. A scheduler takes a process from the top of the queue run it for a quant of time and then stop and put in the end of the queue. Then takes next from the top and repeat that way until the queue is not empty
