---
created: 2024.07.04 09:21
updated: 2024.07.05 11:13
review: 1 week
---

#note #job-interview #javascript

# When does try/catch capture async errors and when does it not?

Try/catch captures async errors within the same event loop iteration, but not across multiple iterations. So basically it does not catch scheduled [[micro and macro tasks order|macro tasks|]]

> [!INFO] See
> [[Technical Interview questions]]
