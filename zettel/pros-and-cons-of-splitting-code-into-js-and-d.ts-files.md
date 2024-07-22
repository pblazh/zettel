---
aliases: 
created: 2024.06.30 01:12
updated: 2024.07.22 10:31
tags:
  - note
  - job-interview
  - javascript
  - typescript
review: 1 month
---

# What are the pros and cons of splitting code into .js and separate .d.ts typings?

The main **pro** is that you can ship already compiled code which eliminates possible compilation issues when you TypeScript settings are different then client settings. It especially painful if they are less strict, or relay on newer version of TS.

However, maintaining two separate files can lead to synchronisation challenges.

Another negative issue that client can only see in their IDE only types not the source of those types, which could be less sound.

> [!INFO] See
