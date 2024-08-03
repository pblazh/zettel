---
created: 2024.07.30 10:54
updated: 2024.08.01 11:09
review: 1 month
aliases:
  - secrets
tags:
  - note
  - job-interview
---

# Where to keep secrets? (api keys, tokens and database passwords)

The best approach is to keep them in a vault, ie Hashicorop or [AWS](aws.md) vault.

Another option is to store in the infrastructure provided, ie for [CI/CD](ci-cd.md) they can be stored on CI side and provided as environment variables

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
