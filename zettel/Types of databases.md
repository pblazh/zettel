---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, system-design, database]
---

# Types of Databases

To make an informed decision, we will examine the `data types` and `read/write patterns`.

[Database](Database.md)s could be:

## By query

### Non-relational

Non-relational databases are grouped into four categories:

- key-value stores
	- scale horizontally well
	- low latency to access data
- document stores
- column stores
- graph stores

### Relational

Those usually use [SQL](SQL.md) for requests.

- Do not handle long tail of data well `need some examples`
- When indexes grow large random access is expensive

## By purpose

### Transactional

When you usually need to extract data of a single row

### Analitical

### Column oriented

- [Column database](Column%20database.md)
- [Materialised view](Materialised%20view.md)
- [Warehouse](Warehouse.md)

### Spatial

[Quadtree](Quadtree.md)

[Spatial database](Spatial%20database.md)

## References

[zettel/System Design Interview](zettel/System%20Design%20Interview.md)

> [!INFO] See
> [System Design](System%20Design.md)
> [Database](Database.md)
