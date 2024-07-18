---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-task]
---

# Design a web crawler

Web frontier. Create a component which handle storing and returning the next URL to fetch. Consider according to their priority.

Consider:

- relevance. How close the url to the starting point
- politeness. To not DDOS the same domain

## Politness

Have separate queues for domains. Each queue has a timer, when a task from this queue could be picked

## Prioritiser

Some component which getting the url compute its priority. Might have an inner state affected by previous URLs

 There could be separate queues by priority. Prioritiser select tasks from the queues by domain and store them into queues by priority

>[!INFO] Consider
>- robots.txt
>- DNS cache
>- Locality. Have workers in different regions download pages from that region
>- Detect spider traps. Too many pages under the same subdomain etc.
>- Detect a useless noise



> [!INFO] See
> [System Design](System%20Design.md)
