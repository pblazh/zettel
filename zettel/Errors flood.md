---
created: 2023.07.26_07:39:30
updated: 2023.07.26_07:43:59
---

#note #system-design

# Errors flood

A situation when one error cause even more error happen until system go out of control.

Imagine a situation when an error on a service make make it works slower and because of that more requests a collected in a queue so when service is back it overloaded which make it work even slower. A monitoring tool notice it and reboot it ot relieve which make it even worse. As a result you have a [[DDoS]] like effect.

> [!INFO] See
> [[System Design]]