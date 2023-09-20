---
created: 2023.09.20_01:38:50
updated: 2023.09.20_01:44:46
---

#note #programming #CS

# Monotonic clock

To detect an order of operation [[Time of a day clock]] can not be used as for example it could jump back due to [[NTP protocol|NTP]] update.

So monotonic clock is the clock which give you a number a seconds since computer started but it guaranties it is always increases.

In **JavaScript** `performance.now();` should be used instead of `date.now()`

> [!INFO] See
> [[Programming]]