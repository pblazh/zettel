---
aliases: 
created: 2024.06.29 05:39
updated: 2024.07.21 08:26
tags:
  - note
  - job-interview
  - nodejs
  - javascript
review: 2 weeks
---

# What is it an `AbortController`? Provide examples of APIs where it is used

[Abort controller](Abort%20controller.md) gives a way to pass a possibility to abort a long process to some consumer.

For instance, it can be used to cancel a file upload process when a user clicks on a stop button.

Natively used in promises, fetch, http.request, fs.readFile etc.

I used in WEB-KYC to abort preflight-record-shoot-record flow whenever user is out of view.

IE User has a button to stop uploading some big request.

> [!INFO] See
