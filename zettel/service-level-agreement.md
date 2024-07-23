---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.23 11:32
tags: [note, CS, system-design]
---

# Service level agreement

Availability of a system measured in percentage of the availability in time. Usually talking about a number of nines in that number:

| Availability % | Downtime per day | Downtime per year |
| -------------- | ---------------- | ----------------- |
| 99%            | 14 min           | 4 days            |
| 99.9%          | 1 min            | 9 hours           |
| 99.99%         | 7 sec            | 53 min            |
| 99.999%        | 1 sec            | 5 min             |

This is usually an important part of [slo](slo.md)

> [!INFO] See
> [system-design](system-design.md)
