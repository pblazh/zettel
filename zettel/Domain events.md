---
created: 2022.09.02
---
#note #system-design #DDD 

# Domain events
Is a record of some significant ==business== event in a [[Bounded context]]

Each event should contain 
- a name which describes what [[Aggregate]] changed 
- a timestamp and/or a causal identifier of a source event to be able precisely determine order of events aka [[Causal consistency]]
- enough data to be able to know the changes in the [[Aggregate]] without comparing its state before and after. See [[Event sourcing]]
