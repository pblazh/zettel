---
created: 2022.08.17_06:57:30
updated: 2023.07.25_06:37:22
---

#note #CS #system-design

# Types of  [[Database]]s

To make an informed decision, we will examine the `data types` and `read/write patterns`.

[[Database]]s could be:

## Non-relational

Non-relational databases are grouped into four categories:

- key-value stores
    - scale horizontally well
    - low latency to access data
- document stores
- column stores
- graph stores

## Relational

Those usually use [[SQL]] for requests.

- Do not handle long tail of data well `need some examples`
- When indexes grow large random access is expensive

## References:

[[zettel/System Design Interview]]

> [!INFO] See
> [[System Design]]
> [[Database]]
