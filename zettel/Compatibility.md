---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.21 09:36
tags: [note, system-design]
---

# Compatibility

There are two types of compatibility:

## Backward compatibility

New client can understand an obsolete data schema

## Forward compatibility

Old client can understand a new data schema

## Ideas

### You have to plan schema evolution

if you want to have a guarantee of specific type of compatibility, otherwise you'll ended up with duplicated fields, fields which nobody uses

### Data outlives code

unless you do the full migration including backups or remove the data.

### You can not introduce a new or remove an old **required** field

- If you adde a new *required* field a new client won't read historical data and you broke a **Forward compatibility**
- If you remove a *required* field an old client won't read new data and you broke a **Forward compatibility**

### Preservation of unknown fields

If your old client reads a new data modifies some fields data back and does not care about *unknown* fields it might remove data which is meaningful for a new client.

> [!INFO] See
> [System Design](System%20Design.md)
