---
aliases: 
created: 2024.01.13 09:23
updated: 2024.07.22 12:52
tags: [note, programming, javascript, web-development]
---

# Notification API

```javaScript
function notifyMe() {
  if (!("Notification" in window)) {
// Check if the browser supports notifications
    alert("This browser does not support desktop notification");
  } else if (Notification.permission === "granted") {
// Check whether notification permissions have already been granted;
// if so, create a notification
    const notification = new Notification("Hi there!");
  } else if (Notification.permission !== "denied") {
// We need to ask the user for permission
// requestPermission only work if it is triggered by user interaction
    Notification.requestPermission().then((permission) => {
      // If the user accepts, let's create a notification
      if (permission === "granted") {
        const notification = new Notification("Hi there!");
        // …
      }
    });
  }
}
```

> [!INFO] See
> [web-development](web-development.md)
> [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API)
