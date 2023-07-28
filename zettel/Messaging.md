---
created: 2022.08.24_05:09:21
updated: 2023.07.25_06:28:34
---

#note #CS #system-design

# Messaging

- One way "Fire and forget"
- add id to each message (deduplication)
- store messages locally before sending them
- sending non-blocking asynchronously where receiver is in blocking

Messaging has better performance under the high load because those extra messages could be stored on the disk instead of RAM and threads as [[RPC]] do

Messaging is parallelising easing so throughput in real life usually better

> [!INFO] See
> [[System Design]]
> [[Byzantine Generals Problem]]