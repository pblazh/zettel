---
created: 2023.07.14_09:12:55
updated: 2023.07.25_06:34:45
---

#note #CS #database

# Spatial [[Database]]

The database intended to store spatial coordinates like the Google map. It could be imitated by SQL

```SQL
SELECT * FROM db 
WHERE latitude  > 10 AND latitude  < 20 
  AND longitude > 15 AND longitude < 25; 
```

But in such case data might not be located in a continues block of drive which is bad for performance.

> [!INFO] See
> [[Database]]