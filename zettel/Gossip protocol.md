---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design]
---

# Gossip [Protocol](Protocol.md)

Gossip [protocol](protocol.md) is the way to share information in the [Peer-To-Peer](Peer-To-Peer) network.

Gossip protocol might be used to detect health of nodes in a distributed system.

Each Peer owns a table with addresses of Peers and their heartbeat counters and the last time they were known to be healthy.

Once in some period of time the Peer bumps up its own counter and send the table to random neighbours

When the node receives an update from a neighbour it updates the table

I the node noticed that some other node heartbeat was not updated for a long period it reports the node being presumably dead.

Another usage [Torrent](Torrent) where the [Gossip protocol](Gossip%20protocol.md) is used to share information about which peer has what chunk of data when uploading or downloading a big volume of data on multiples nodes.
