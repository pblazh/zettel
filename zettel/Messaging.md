---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Messaging

- One way "Fire and forget"
- add id to each message (deduplication)
- store messages locally before sending them
- sending non-blocking asynchronously where receiver is in blocking

Messaging has better performance under the high load because those extra messages could be stored on the disk instead of RAM and threads as [RPC](RPC.md) do

Messaging is parallelising easing so throughput in real life usually better

> [!INFO] See
> [System Design](System%20Design.md)
> [Byzantine Generals Problem](Byzantine%20Generals%20Problem.md)
