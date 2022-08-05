---
created: 2022.08.05
---
#note #system-design 

# Gossip protocol

Gossip protocol is a way to detect health of nodes in a distributed system.

Each node own a table with addresses of nodes their heartbeat counters and the last time they were known to be healthy.

Once in some period of time the node bumps up its own counter and send the table to random neighbours

When the node receives an update from a neighbour it updates the table

I the node noticed that some other node heartbeat was not updated for a long period it reports the node being presumably dead.
