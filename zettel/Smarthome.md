---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, idea]
---

# Smarthome

Home made smart home backend

## Downsides of existing solutions

- HomeAssistant is unreliable and the rest is even worse

## Entities

```mermaid
classDiagram

class Device
Device : + string id
Device : + string friendly_name

class Flow
Flow : + string id
Flow : + string friendly_name
Flow : + string machine
Flow : + string step
```

> [!INFO] See
> [Ideas](Ideas.md)
