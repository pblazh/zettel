---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:32
tags: [note, CS, system-design, system-design-bit]
---

# Heartbeat service

An approach to keep track which off the clients is offline.

Naive approach is to send status update, like "disconnected" but it works badly with unexpected crushes and temporal failures.

The better approach for client is to send heartbeat message with some interval to a dedicated service. And that service decides is a client online or not depending on when the last heartbeat message was received.

> [!INFO] See
> [System Design](System%20Design.md)
