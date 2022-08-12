---
created: 2022.08.02
---
#note #CS #system-design

> [Source](https://learn.particular.net/courses/take/distributed-systems-design-fundamentals-online/)

# Fallacies of Distributed Computing
#### Network is reliable
- Start code with a solution what happened if network fails.
- Consider if it is important if failure happened on the way there or during a response
- Consider if it retry could cause problems
- Consider using some message queue solution

#### Latency is not a problem
| Operation                             | time          |
|---------------------------------------|---------------|
| One cpu cycle                         | 1 seconds     |
| Level 1 cache access                  | 3 seconds     |
| Level 2 cache access                  | 9 seconds     |
| Level 3 cache access                  | 43 seconds    |
| Main memory access DRAM               | 6 minutes     |
| Solid state drive access              | 2-6 days      |
| Rational disk access                  | 1-12 month    |
| Internet San Francisco to NY          | 4 years       |
| Internet San Francisco to UK          | 8 years       |
| Internet San Francisco to AU          | 19 years      |
| TCP packet retransmit                 | 105-317 years |
| OS virtualisation system reboot       | 423 years     | 
| Hardware virtualisation system reboot | 4,000 years   |
| Physical system reboot                | 32,000 years  |

#### Bandwidth is not a problem
- 1 gigabit = 128mb / per second = 64mb + TCP = 32 + serialisation
- If there is performance issue new server instance spawned, bandwidth /= number of servers
- Storage capacity grew *=1000 where bandwidth grew *=10
- Prefetch or not is battle latency against bandwidth


##### Segregating APIs by performance
Each API has a long running and a fast critical endpoints. They could be segregated by importance 

```mermaid
classDiagram  
class User  {
    report() slow
    freeze() critical
}
	
class Business  {
    report() slow
    freeze() critical
}


class Critical  {
    freezeUser() critical
    freezeBusines() critical
}

class Slow  {
    reportUser() slow
    reportBusiness() slow
}

Critical --> User
Critical --> Business

Slow --> User
Slow --> Business
```

#### The network is secure
 - Prepare for being hacked in advance. PR, lawyers and only after that back-ups etc

#### The network topology won't change
- Not only servers but also clients could change network address any time

> Could cause timeouts and even being used in DDOS if server holds address of a client and it unexpectedly disappears, causing waiting for an http timeout 

To avoid a [[Distributed monolith]] do performance tests early.

#### The admin will know what to do
The more configurable a system is the less chance somebody knows how the system works

- Slow down development, do not postpone decisions, document extensively etc...
- Regularly rollout system from scratch to check if it still works
- To create a  highly available service [^SLA]  make sure it is possible to have different version run on different nodes simultaneously. Plan backward compatibility in advance. 
- Make sure it is possible take down one part of a system instead of taking down the system entirely
- Log wisely not excessively

#### Transport cost is not a problem
- Quite often the most cpu intensive operation of a system is serialisation / deserialisation
- Moving data across systems could have its cost. 
> [!EXAMPLE]-
> A system has an automatic backup -- it's good
> It also has a network connection backup, if land network is not available switch over a cellular network -- which is also good
> **But** making a backup could unexpectedly cost a lot of money, if switching on the cellular network happened

#### Then network is homogeneous
Even though network is build on the same standards different parts might implement them differently

#### The system is atomic
The system contains multiple parts and it's extremely difficult to say if some changes in one part will break another part. For example sharing data through a database could errors, especially if json is stored in varchar column ;)

#### The system is finished
There is no such thing as finished software. If it's not being developed it's a dead one.
If so there is no such thing as maintenance. Software is a long living product.

> [!QUESTION] The question why most senior developers develop the system in the beginning while it is still small and simple, and left to juniors when it becomes monstrous and convoluted? See [[Product VS Project]]

> [!QUESTION] If you say that only full rewrite could save the system, do you have facts that something changed so the system built for the second time would be different from the previous one. ("I'm smarter than them" does not work)
#### Business logic should be centralised


[^SLA]: [[Service level agreement]]