---
created: 2023.07.28_02:45:18
updated: 2023.07.29_07:06:04
aliases:
    - LSM
    - Log Structrured Merge Tree
    - SStable
    - Sorted String Table
---

#note #programming #database #data-structure #tree

# Log Structured Merge Tree

# Sorted String Table

# SSTable

A file structure used to store database data on a disk.

- Chunks are sorted in memory and written to a separate files
- When need to extract data, hash is calculated then selected the most recent file which starts from the smaller key and ends with a bigger key.
- a process in background joins pairs of files keeping them sorted and compact.

> [!INFO] See
> [[LSM vs B-Tree]]
> [[Programming]]
> [[Bigtable. A Distributed Storage System for Structured Data]]