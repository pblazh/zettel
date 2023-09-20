---
created: 2023.09.20_12:46:54
updated: 2023.09.20_01:09:08
---

#note #system-design

# Two-phase commit

### Success

If the coordinator received an agreement message from all participants during the commit-request phase:

- The coordinator sends a commit message to all the participants.
- Each participant completes the operation, and releases all the locks and resources held during the transaction.
- Each participant sends an acknowledgement to the coordinator.
- The coordinator completes the transaction when all acknowledgements have been received.

> [!ATTENTION]
> If participant voted YES it has perform the transaction no matter what
>

```mermaid
sequenceDiagram
actor Coordinator
participant DB_1
participant DB_2

Coordinator ->> DB_1 : Query
DB_1 -->> Coordinator : YES

Coordinator ->> DB_2 : Query
DB_2 --> Coordinator : YES

loop Untill succeed
    Coordinator ->> DB_2 : Write
    DB_2 -->> Coordinator : DONE
    
    Coordinator ->> DB_2 : Write
    DB_2 -->> Coordinator : DONE
end


```

### Failure

If any participant votes No during the commit-request phase (or the coordinator's timeout expires):

- The coordinator sends a rollback message to all the participants.
- Each participant undoes the transaction using the undo log, and releases the resources and locks held during the transaction.
- Each participant sends an acknowledgement to the coordinator.
- The coordinator undoes the transaction when all acknowledgements have been received.

```mermaid
sequenceDiagram
actor Coordinator
participant DB_1
participant DB_2

Coordinator ->> DB_1 : Query
DB_1 ->> Coordinator : OK

Coordinator ->> DB_2 : Query
DB_2 ->> Coordinator : NO

Coordinator ->> DB_1 : Rollback
DB_1 ->> Coordinator : DONE

Coordinator ->> DB_2 : Rollback
DB_2 ->> Coordinator : DONE

```

> [!INFO] See
> [[Paxos algorithm]]
> [[Raft algorithm]]