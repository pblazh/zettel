---
created: 2023.08.21_11:29:18
updated: 2023.08.21_11:36:27
---

---
created: 2023.08.21_11:29:25
updated: 2023.08.21_11:29:25
---

#note #idea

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

## Arch

```mermaid
classDiagram

class Main
Main : + string id
Main : + string friendly_name

class Flow
Flow : + string id
Flow : + string friendly_name
Flow : + string machine
Flow : + string step

```

> [!INFO] See
> [[Ideas]]