---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.23 11:19
tags: [note, CS, system-design, database]
---

# Types of Databases

To make an informed decision, we will examine the `data types` and `read/write patterns`.

[database](database.md)s could be:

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

Those usually use [sql](sql.md) for requests.

- Do not handle long tail of data well `need some examples`
- When indexes grow large random access is expensive

## By purpose

### Transactional

When you usually need to extract data of a single row

### Analitical

### Column oriented

- [column-database](column-database.md)
- [materialised-view](materialised-view.md)
- [warehouse](warehouse.md)

### Spatial

[quadtree](quadtree.md)

[spatial-database](spatial-database.md)

## References

[system-design-interview](system-design-interview.md)

> [!INFO] See
> [system-design](system-design.md)
> [database](database.md)
