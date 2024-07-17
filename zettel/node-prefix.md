---
aliases: 
created: 2024.06.30 01:21
updated: 2024.07.17 09:44
tags: [note, job-interview, nodejs]
---

# Why do I need to add the `node:` prefix when loading built-ins?

This is required to distinguish between built-in nodes and user-defined nodes, which might be a security issues if somebody publish a malicious package with a name of a build-in package ie `fs`, `http` etc

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
