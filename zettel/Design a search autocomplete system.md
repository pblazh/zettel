---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-task]
---

# Design a search autocomplete system

Use [Trie data structure](Trie%20data%20structure.md). Have a copy in memory. Longterm it is stored in a key-value database for fast rebuild or as a serialised obj.

There is no need to update that structure in real life so logs could be gathered and once a week an updated version of a trie build.

For performance reasons each prefix node could also contain top N requests with this prefix

Make sure that clients requests are cached in a browser

Consider the obscenity filter

> [!INFO] See
> [How We Built Prefixy](https://medium.com/@prefixyteam/how-we-built-prefixy-a-scalable-prefix-search-service-for-powering-autocomplete-c20f98e2eff1)
> [Prefix Hash Tree](Prefix%20Hash%20Tree.md)
> [System Design](System%20Design.md)
