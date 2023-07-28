---
created: 2022.08.15_07:35:47
updated: 2023.07.14_02:57:02
---
#note #CS #system-design 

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