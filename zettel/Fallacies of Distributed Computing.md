2022-08-0217:21
tags: #CS #system-design

# Fallacies of Distributed Computing
#### Network is reliable
- Start code with a solution what happened if network fails.
- Consider if it is important if failure happened on the way there or during a response
- Consider if it retry could cause problems
- Consider using some message queue solution

#### Latency is not a problem
Operation                             | time
--------------------------------------|-----
One cpu cycle                         | 1 seconds
Level 1 cache access                  | 3 seconds
Level 2 cache access                  | 9 seconds
Level 3 cache access                  | 43 seconds
Main memory access DRAM               | 6 minutes
Solid state drive access              | 2-6 days 
Rational disk access                  | 1-12 month 
Internet San Francisco to NY          | 4 years 
Internet San Francisco to UK          | 8 years 
Internet San Francisco to AU          | 19 years 
TCP packet retransmit                 | 105-317 years 
OS virtualisation system reboot       | 423 years 
Hardware virtualisation system reboot | 4,000 years 
Physical system reboot                | 32,000 years 

