---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.22 12:49
tags: [note, programming, CS]
---

# Monotonic clock

To detect an order of operation [time-of-a-day-clock](time-of-a-day-clock.md) can not be used as for example it could jump back due to [NTP](NTP%20protocol) update.

So monotonic clock is the clock which give you a number a seconds since computer started but it guaranties it is always increases.

In **JavaScript** `performance.now();` should be used instead of `date.now()`

> [!INFO] See
> [programming](programming.md)
