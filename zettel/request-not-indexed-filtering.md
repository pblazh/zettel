---
aliases: 
created: 2024.07.21 07:59
updated: 2024.07.21 08:09
tags:
  - note
  - job-interview
  - database
review: 3 days
---

# How do do you improve request filtering not indexed field?

Imagine you have a huge table in a [database](database.md) which is indexed by one field `user_id` by we have to get request filtered by `user_id` and `is_read` how do you optimise such request?

One approach is to create a composite index on both `user_id` and `is_read`.

Another approach is to do **Subrequest** filter out by `user_id` and then filter from much smaller amount by `is_read`?

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
