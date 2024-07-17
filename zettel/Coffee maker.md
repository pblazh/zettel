---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-task]
---

# Coffee maker

The software design problem from [[Coffee]] article which in case is borrowed from the [[First Principles of OOD and UML"]] book.

The proposed solution contains of

`[[Aggregate]]`, `Device`s, `Controller`s, `Monitor`s and `Scheduller`s.

## Aggregate

Combines `Controller`s

## Controller

Contains a state machine which responsibility is to change states according to the hardware changes. See a [[State pattern]].

## Device

Is a software implementation of a hardware

## Monitor

Observe the changes of the devices and notifies the controller.

## Scheduler

Defines in which way a monitory request the devices. It can be a timer or a hardware interruptions handler

> [!INFO] See
> [[System Design]]
