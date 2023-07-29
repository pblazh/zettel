---
created: 2023.07.28_03:25:04
updated: 2023.07.28_09:33:15
---

#note #system-design #database

# Write ahead log

Used in databases. Before everything else just write data down into an unordered log. So just in case of eventual crash [[Database]] can restore a correct state. This thing is mostly wright only as speed of recover usually is not important.

> [!INFO] See
> [[System Design]]
> [[Database]]