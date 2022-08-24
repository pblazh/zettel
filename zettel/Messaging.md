---
created: 2022.08.24
---
#note #CS #system-design 

# Messaging

- One way "Fire and forget"
- add id to each message (deduplication)
- store messages locally before sending them
- sending non-blocking asynchronously where receiver is in blocking
