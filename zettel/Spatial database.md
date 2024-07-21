---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, database]
---

# Spatial [database](database.md)

The database intended to store spatial coordinates like the Google map. It could be imitated by [SQL](SQL.md)

```SQL
SELECT * FROM db 
WHERE latitude  > 10 AND latitude  < 20 
  AND longitude > 15 AND longitude < 25; 
```

But in such case data might not be located in a continues block of drive which is bad for performance.

> [!INFO] See
> [database](database.md)
> [Quadtree](Quadtree.md)
