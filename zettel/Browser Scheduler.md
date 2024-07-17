---
aliases: 
created: 2024.06.13 09:28
updated: 2024.07.17 07:37
tags: [note, web-development, javascript]
---

# Browser Scheduler

New Web API to schedule long running task instead of Promise.resolve, setTimeout, or requestAnimationFrame

>[!INFO] Attention
>For now supported only in Chrome based browsers

```javaScript
 window.scheduler
    .postTask(() => "Task executing")
    .then((taskResult) => console.log(`${taskResult}`)) // Log result
    .catch((error) => console.error(`Error: ${error}`)); // Log errors
```

> [!INFO] See
