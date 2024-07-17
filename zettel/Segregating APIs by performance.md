---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design]
---

# Segregating APIs by performance

Each API has a long running and a fast critical endpoints. They could be segregated by importance and then have different networks for different API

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
