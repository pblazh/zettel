---
created: 2023.08.25 08:54
updated: 2024.07.22 12:46
aliases:
    - LSM
    - Log Structrured Merge Tree
    - SStable
    - Sorted String Table
tags: [note, programming, database, data-structure]
---

# Log Structured Merge Tree

# Sorted String Table

# SSTable

A file structure used to store database data on a disk.

- Chunks are sorted in memory and written to a separate files
- When need to extract data, hash is calculated then selected the most recent file which starts from the smaller key and ends with a bigger key.
- a process in background joins pairs of files keeping them sorted and compact.

> [!INFO] See
> [lsm-vs-b-tree](lsm-vs-b-tree.md)
> [Programming](Programming.md)
> [bigtable.-a-distributed-storage-system-for-structured-data](bigtable.-a-distributed-storage-system-for-structured-data.md)
