---
created: 2022.09.01
---
#note #system-design #messaging 

# Query back
A technique in a [[Pub sub]] pattern to prevent [[Event enriching]] flaws. Events are slim but when a consumer service receives it uses a producer id of the event to request a producer service for more data.
