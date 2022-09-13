---
created: 2022.09.01
---
#note #system-design #messaging

# Event enriching
The idea when an event is consumed by some service enriched with some date and republished. Usually considered to be a bad idea as tend to produce bloated events and in some cases even introduce a necessity to analize event data for routing. See [[Pub sub]]

The exception when in the [[Event sourcing]] system created a completely new event which as part of its data contains an id of a source event.

Another option is a [[Query back]] pattern