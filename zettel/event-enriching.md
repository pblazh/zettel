---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.18 06:37
tags: [note, system-design, messaging]
---

# Event enriching

The idea when an event is consumed by some service enriched with some date and republished. Usually considered to be a bad idea as tend to produce bloated events and in some cases even introduce a necessity to analize event data for routing. See [pub-sub](pub-sub.md)

The exception when in the [Event sourcing](Event%20sourcing.md) system created a completely new event which as part of its data contains an id of a source event.

Another option is a [Query back](Query%20back.md) pattern
