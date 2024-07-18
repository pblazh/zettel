---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, messaging]
---

# Query back

A technique in a [Pub-Sub](Pub-Sub.md) pattern to prevent [Event enriching](Event%20enriching.md) flaws. Events are slim but when a consumer service receives it uses a producer id of the event to request a producer service for more data.
