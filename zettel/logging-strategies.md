---
created: 2024.08.16 11:07
updated: 2024.08.16 11:07
review: 1 day
aliases: ["logging-strategies"]
tags:
  - note
  - job-interview
---

# What approaches to logging are there? What are their differences, pros and cons?
Some common logging approaches include centralised logging, structured logging, and event logging. Each has its own benefits and drawbacks in terms of scalability, searchability, and ease of analysis.

The main two approaches are logging locally to a file. Advantage it it is easy to implement and service won't have any external dependencies. However there much more disadvantages:
- limited scalability and potential data loss in case of system failures.
- a need of log-rotate, backup etc
- Lack of centralised access and monitoring.

The better approach is to use a centralised logging service

Good practices are to use 
- Structured logging is a method where log messages are formatted in a predefined structure, typically as key-value pairs, to facilitate parsing and analysis.
- Keeping separate logs for different purposes and required access rights. Ie system errors are stored separate from business events. 


> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
