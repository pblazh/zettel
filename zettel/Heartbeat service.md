---
created: 2022.08.16
---
#note #CS #system-design

# Heartbeat service

An approach to keep track which off the clients is offline. 
Naive approach is to send status update, like "disconnected" but it works badly with unexpected crushes and temporal failures. 

The better approach for client is to send heartbeat message with some interval to a dedicated service. And that service decides is a client online or not depending on when the last heartbeat message was received.