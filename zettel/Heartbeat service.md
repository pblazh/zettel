---
created: 2022.08.17_06:57:30
updated: 2023.07.25_06:28:18
---

#note #CS #system-design #system-design-bit

# Heartbeat service

An approach to keep track which off the clients is offline.

Naive approach is to send status update, like "disconnected" but it works badly with unexpected crushes and temporal failures.

The better approach for client is to send heartbeat message with some interval to a dedicated service. And that service decides is a client online or not depending on when the last heartbeat message was received.

> [!INFO] See
> [[System Design]]