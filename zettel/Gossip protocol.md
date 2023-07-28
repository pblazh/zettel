---
created: 2022.08.05_04:02:46
updated: 2023.07.25_06:31:47
---

#note #system-design

# Gossip [[Protocol]]

Gossip [[protocol]] is the way to share information in the [[Peer-To-Peer]] network.

Gossip protocol might be used to detect health of nodes in a distributed system.

Each Peer owns a table with addresses of Peers and their heartbeat counters and the last time they were known to be healthy.

Once in some period of time the Peer bumps up its own counter and send the table to random neighbours

When the node receives an update from a neighbour it updates the table

I the node noticed that some other node heartbeat was not updated for a long period it reports the node being presumably dead.

Another usage [[Torrent]] where the [[Gossip protocol]] is used to share information about which peer has what chunk of data when uploading or downloading a big volume of data on multiples nodes.
