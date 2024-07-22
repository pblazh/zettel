---
created: 2024.01.13 09:23
updated: 2024.07.17 07:37
aliases:
  - SSE
tags: [note, programming, javascript, web-development]
---

# Server-sent events

 Server-sent events (SSE) is a technology that allows servers to push updates or notifications to clients in real-time over HTTP.

## Client

```javascript
const eventSource = new EventSource("https://example.com/sse", {
    withCredentials: true
});

eventSource.onmessage = function(event) {
  // Handle event data
};
// OR
eventSource.addEventListener("ping", (event) => {
  // Handle event data
});

// Error handling

eventSource.onerror = (err) => {
  console.error("EventSource failed:", err);
};

// ... eventually
eventSource.close();

```

## Server

```javascript
const express = require(‘express’);
const app = express();
const PORT = 3000;

app.use(express.static(‘public’));

let id = 0;

// SSE route
app.get(‘/sse’, (req, res) => {
  res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
  });

  const sendData = (data) => {
       res.write(`event: ping\n`);
       res.write(`id: ${id++}$\n`);
       res.write(`data: ${data}\n\n`);
  };

  // Simulate SSE data
  const intervalId = setInterval(() => {
      const message = new Date().toLocaleTimeString();
      sendData({ message });
  }, 1000);

  // Close SSE connection when the client disconnects
  req.on(‘close’, () => {
      clearInterval(intervalId);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### Advantages and Disadvantages of Server-sent events (SSE) if compare with [WebSocket](WebSocket.md)

#### Advantages

- Easier to implement
- [https](https.md) by default
- Reconnect and retry are implemented out of the box

#### Disadvantages

- One direction only
- Text payload only
- Supports a limited number of connections per browser (**six**)

> [!INFO] See
> [Web-development](Web-development.md)
> [programming](programming.md)
> [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
