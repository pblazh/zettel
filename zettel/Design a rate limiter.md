---
created: 2022.08.01
tags: note CS system-design
---

# Design a rate limiter

## Placement:
- On the client
	- Unreliable
- On the gateway
	- Flexible
	- Dependency on the third party
- On the server
	- Coupled

## Algorithms:
- Token bucket
>	To a bucket tokens are are added at some rate
>	Each request consumes one token
>	If there is no token in the bucket request is rejected
- Leaking bucket
>	FIFO with a throttled pop 
- Fixed window counter
> 	Split timeline into windows and assign counter to each window.
> 	Each request decrement the counter of a current window
> 	If counter of a current window is zero the request is dropped
- Sliding window algorithm
>	Log requests
>	For each request calculate window beginning 
>	Calculate the counter state
>	If counter is zero drop request

## Possible issues:
- Synchronisation
- Performance
- Accuracy

	See details [[Rate limiter implementation]]
