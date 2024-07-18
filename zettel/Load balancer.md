---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-bit]
---

# Load balancer

Is a type of [Reverse proxy](Reverse%20proxy) which distributes traffic across servers using some [Server selection strategy](#Server%20selection%20strategy)

## Server selection strategy

### Round Robin

The simplest strategy. Just put all the services on a circle and select them on by one

```mermaid
graph LR; 
A-->B; 
B-->C; 
C-->A;
```

In real life you also have to handle eventual death of a nod so instead of number [Consistent hashing](Consistent%20hashing.md) and [Heartbeat service](Heartbeat%20service.md) are used.

### Weighted Round Robin

Same as [Round Robin](#Round%20Robin) but each node has a weight so some nodes get more requests than other.

```nginx
http {
    upstream back {
        server localhost:3000 weight=3;
        server localhost:4000;
    }
    server {
        localhost / {
            proxy_pass http://back
        }
    }
}
```

### Load based balancing

Very similar to [Weighted Round Robin](#Weighted%20Round%20Robin) but weigh is calculated dynamically based on how loaded is the server ie how many requests it has in queue.

### Region based balancing

Different regions are handled by different servers.

### IP based balancing

Same client alway goes to the same server, which is good for [Cache](Cache.md).

### Path based balancing

Requests are redirected according to the request path. So different parts of the application is handled by different servers.

## Multi layer balancers

Quite often balancers a put in layers so ,for example, first request are redirected by [Region based balancing](#Region%20based%20balancing) to handle people from different countries and then a [Round Robin](#Round%20Robin) to handle the load.

```mermaid
graph LR
client#1 --> Region_based
client#2 --> Region_based
client#3 --> Region_based
Region_based --> Round_Robin#1
Region_based --> Round_Robin#2
Round_Robin#1 --> Region#1_Server#1
Round_Robin#1 --> Region#1_Server#2
Round_Robin#1 --> Region#1_Server#3
Round_Robin#2 --> Region#2_Server#1
Round_Robin#2 --> Region#2_Server#2
Round_Robin#2 --> Region#2_Server#3
```

> [!INFO] See
> [System Design](System%20Design.md)
