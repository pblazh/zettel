---
created: 2022.08.22
---
#note #CS #system-design 

# System errors handling
Errors could be separated as `retriable` with a counter and `final` and put into a queue, this way an error handling worker could pick an error and retry it one more time. 