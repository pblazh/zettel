---
aliases: 
created: 2024.01.20 10:13
updated: 2024.07.17 07:37
tags: [note, management]
---

# Pull vs Push process management

Processes are often organised in chains, so on department consume production of an another deportment. Like **Owner** -> [Business analytic](Business%20analytic) -> **Developer** -> [QA](QA).

## Push model

Owner create a task to perform analysis. Analytic do and create a task for a Developer

## Pull model

Owner create a task for **developer**. Then **developer** create a task for an **analytic**. to perform analysis. This way is better as in this scenario an **analytic** only perform analysis which is needed.

In [Scrum](Scrum.md) the same way [QA](QA) and [Product Owner](Product%20Owner) create a task for **developers** what they are going to consume and **developers** only do things which are required

> [!INFO] See
> [Management](Management.md)
