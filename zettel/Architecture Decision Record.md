---
created: 2023.11.11 11:01
updated: 2024.07.17 03:37
aliases:
  - ADR
tags: [note]
---

# Architecture Decision Record

Any time some architectural decision made write it down with versioning and an established format

```
# OPM1: Use ADRS for decision tracking

## Status
Accepted

## Context
A microservices architecture is complex and we'll need to make many
decisions. We'll need a way to keep track of the important decision
we make, so that we can revisit and re-evalute them in the future.
We'd prefer to use a lightweight, text-based solution so that we
don't have to install any new software tools.

## Decision
We've decided to use Michael Nygard's lightweight architectural
decision record (LADR) format.

## Consequences
We'll need to write decision records for key decisions
```


> [!INFO] See
