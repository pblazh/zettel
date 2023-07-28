---
created: 2022.08.17_06:57:30
updated: 2023.07.25_06:37:22
---

#note #CS #system-design #database 

# Types of  Databases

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
### Column based
When you need to extract data of single column for analysis. Because column data is stored nearby on a disk it is faster to read and better compressed.

See
- [[Materialised view]] 
- [[Warehouse]]

### Spatial
[[Quadtree]]
[[Spatial database]]

## References:

[[zettel/System Design Interview]]

> [!INFO] See
> [[System Design]]
> [[Database]]
