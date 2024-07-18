---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note]
---

# Open host service

Some service which establishes the way to communicate with a specific [Bounded context](Bounded%20context.md). It might be [RPC](RPC.md), REST or a Message queue.

Open host service also defines a ==Published language== which is a based on a [Ubiquitous language](Ubiquitous%20language.md) of the context. Ideally the published language has to be defined by some sort of publically available schema.
