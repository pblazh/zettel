---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.22 12:44
tags: [note, system-design]
---

# Latency of computer operations

| Operation                           | time            |
|-------------------------------------|-----------------|
| L1 cache reference                  |          0.5 ns |
| Branch mispredict                   |          5 ns   |
| L2 cache reference                  |          7 ns   |
| Mutex lock/unlock                   |         25 ns   |
| Main memory reference               |        100 ns   |
| Compress 1K bytes with Zippy        |      3,000 ns   |
| Send 1K bytes over 1 Gbps network   |     10,000 ns   |
| Read 4K randomly from SSD*          |   150,000 ns    |
| Read 1 MB sequentially from memory  |    250,000 ns   |
| Round trip within same datacenter   |    500,000 ns   |
| Read 1 MB sequentially from SSD*    |  1,000,000 ns   |
| Disk seek                           |  10,000,000 ns  |
| Read 1 MB sequentially from disk    |  20,000,000 ns  |
| Send packet CA->Netherlands->CA     | 150,000,000 ns  |

If scale one CPU cycle up to a second, then:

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

> [!INFO] See
> [System Design](System%20Design.md)
