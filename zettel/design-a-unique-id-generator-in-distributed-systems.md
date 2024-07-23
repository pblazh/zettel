---
aliases: 
tags: 
created: 2024.07.17 07:04
updated: 2024.07.22 12:26
---

# Design a unique id generator in distributed systems

## Multi-master replication

Each database server has it's `start_id` and `step`, where `step` is equal number of servers. The first record is created with `id=start_id` and auto-increment is equal `step`

### Pros

- simple

### Contras

- Hard to change a number of databases
- Order across servers is not strictly by time

## UUID [^uuid]

### Pros

- easy to scale

### Contras

- do not go up with time
- not numeric

## Ticket server

Create one server which is responsible for the auto-increment.

### Pros

- scalable
- order of ids is strict across servers

### Contras

- single point of failure

[reference](https://code.flickr.net/2010/02/08/ticket-servers-distributed-unique-primary-keys-on-the-cheap/)

## Twitter Snowflakes

Generate id on each server as:

`timestamp` + `server id` + `machine id` + `local counter`

`server id` and `machine id` are static and defined via configuration

`local counter` is counter of ids generated during the same millisecond

### Pros

- scalable
- sortable

### Contras

- depends on the time synchronisation across the servers

[Twitter announce](https://blog.twitter.com/engineering/en_us/a/2010/announcing-snowflake)

[Wikipedia](https://en.wikipedia.org/wiki/Snowflake_ID)

> [!INFO] See
> [System Design](System%20Design.md)

[^uuid]: [uuid](uuid.md)
