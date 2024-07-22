---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.18 07:01
tags: [note, system-design, messaging]
---

# Query back

A technique in a [Pub/Sub](pub-sub.md) pattern to prevent [event enriching](event-enriching.md) flaws. Events are slim but when a consumer service receives it uses a producer id of the event to request a producer service for more data.
