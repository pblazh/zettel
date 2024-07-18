---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, system-design, system-design-task]
---

# Design a rate limiter

## Placement

- On the client
	- Unreliable
- On the gateway
	- Flexible
	- Dependency on the third party
- On the server
	- Coupled

## [Algorithm](Algorithm.md)s

- **Token bucket**
>	To a bucket tokens are are added at some rate
>	Each request consumes one token
>	If there is no token in the bucket request is rejected
- **Leaking bucket**
>	FIFO with a throttled pop
- **Fixed window counter**
> 	Split timeline into windows and assign counter to each window.
> 	Each request decrement the counter of a current window
> 	If counter of a current window is zero the request is dropped
- **Sliding window**
>	Log requests
>	For each request calculate window beginning
>	Calculate the counter state
>	If counter is zero drop request

## Possible issues

- Synchronisation
- Performance
- Accuracy


> [!INFO] See
> [Rate limiter implementation](Rate%20limiter%20implementation.md)
> [System Design](System%20Design.md)
