---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS]
---

# Distributed consensus

[Byzantine Generals Problem](Byzantine%20Generals%20Problem.md) for computers but with `N` generals.

## Two-Phase Commit. 2-PC

- It might have dead lockss
- It doesn't handle scenario when a coordinator and one participant died mid transaction
There is a coordinator whose responsibility is to ensure transactions being delivered.
The coordinator send start transaction message to all participants and wait for an unanimous response. If some response is missed the roll back message is sent to all the participants

```mermaid
sequenceDiagram
    Coordinator ->> Performer_1: VOTE. Start transaction
    activate Performer_1
    
    Coordinator ->> Performer_2: VOTE. Start transaction
    activate Performer_2
    
    Performer_1 -->> Coordinator: YES. Started
    Performer_2 --X Coordinator: YES. Not started
    
    Coordinator ->> Performer_1: ROLLBACK
    Coordinator ->> Performer_2: ROLLBACK
    
    Performer_1 -->> Coordinator: ACKNOWLEDGE
    deactivate Performer_1
    
    Performer_2 -->> Coordinator: ACKNOWLEDGE
    deactivate Performer_2
```

### Fallacies

- It's blocking. All the participants wait for the slowest one
- It might have dead locks
- It doesn't handle scenario when a coordinator and one participant died mid transaction

## Three phase commit. 3-PC

```mermaid
sequenceDiagram
    Coordinator ->> Performer_1: VOTE
    Coordinator ->> Performer_2: VOTE
    Performer_1 -->> Coordinator: ACKNOWLEDGE
    Performer_2 -->> Coordinator: ACKNOWLEDGE
    
    Coordinator ->> Performer_1: PREPARE.
    activate Performer_1
    
    Coordinator ->> Performer_2: PREPARE.
    activate Performer_2
    
    Performer_1 -->> Coordinator: YES.
    Performer_2 -->> Coordinator: YES.
    
    Coordinator ->> Performer_1: COMMIT
    Coordinator -X Performer_2: COMMIT
    
    Performer_1 -->> Coordinator: ACKNOWLEDGE
    deactivate Performer_1
    
    Performer_2 -->> Coordinator: ACKNOWLEDGE
    deactivate Performer_2
```

The difference is:

- There is 3 phases Vote, Prepare and Commit
- Even if performer do not receives a Commit message it still performs a transaction.
It helps with possible dead locks from the 3-PC

## State replication

[Protocol](Protocol.md)s like Raft, [Paxos](../files/paxos.pdf), and Zab are popular and widely used solutions to the problem of distributed consensus. These implement state replication or primary-backup using leaders, quorums, and replicas of operation logs or incremental delta states.

Those solutions can survive partitioning [CAP theorem](CAP%20theorem.md) as they could select a new Coordinator for a partition.
