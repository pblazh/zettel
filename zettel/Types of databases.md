---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, system-design, database]
---

# Types of Databases

To make an informed decision, we will examine the `data types` and `read/write patterns`.

[[Database]]s could be:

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

Those usually use [[SQL]] for requests.

- Do not handle long tail of data well `need some examples`
- When indexes grow large random access is expensive

## By purpose

### Transactional

When you usually need to extract data of a single row

### Analitical

### Column oriented

- [[Column database]]
- [[Materialised view]]
- [[Warehouse]]

### Spatial

[[Quadtree]]

[[Spatial database]]

## References

[[zettel/System Design Interview]]

> [!INFO] See
> [[System Design]]
> [[Database]]
