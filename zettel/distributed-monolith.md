---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Distributed monolith

If a system was intended to be distributed, but ended being a monolith because of wrong coupling etc the best approach is recognise it and deploy it as a monolith. Having a distributed monolith communicating over the network is too expensive
