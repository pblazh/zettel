---
created: 2023.01.04
---
#note #system-design #CS

# Orchestration VS Choreography

Patterns of a software architecture

## Orchestration
There is one entity to rule other services. It is responsible for calling other services in a correct order, perform a rollback in case of failure, etc.

## Choreography
 There is an event broker and all the entities react on dedicated messages and broadcast success and failure messages themselves. Each service is responsible for rollback itself as a reaction on a certain message. 
 
>[!SEE]
-  [[Domain events]]
 - [[Reactive Design Patterns]]
 
  

