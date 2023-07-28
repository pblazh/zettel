---
created: 2022.09.13_11:02:15
updated: 2023.07.25_06:33:56
---

#note #system-design #messaging

# Query back

A technique in a [[Pub-Sub]] pattern to prevent [[Event enriching]] flaws. Events are slim but when a consumer service receives it uses a producer id of the event to request a producer service for more data.
