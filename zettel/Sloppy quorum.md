---
created: 2023.09.20_09:45:02
updated: 2023.09.20_09:49:26
---

#note #system-design #database

# Sloppy quorum

Some time you have to have a higher availability instead of reliable consistency. See [[CAP theorem]]

You have an additional DB. So when a dedicated DB is down, you write data on that additional DB and when the dedicated one restored, get data from temp and resend it.

Downside is that write is successful but it's not really stored in a dedicated DB

> [!INFO] See
> [[Replication]]