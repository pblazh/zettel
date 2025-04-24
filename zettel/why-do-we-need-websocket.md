---
created: 2025.04.24 12:14
updated: 2025.04.24 12:21
review: 1 day
aliases: ["Why do we need WebSocket, why is using socket.io a bad option in 2023, and what should we buy for WebSocket?"]
tags:
  - note
  - job-interview
---

# Why do we need WebSocket, why is using socket.io a bad option in 2023, and what should we buy for WebSocket?

Socket is need for full duplex client/server communication

## Alternatives for WebSockets

### 1. **Raw WebSocket API**

- **Use if:** You want full control, minimal overhead, and don’t need high-level abstractions.
- **Pros:** Lightweight, standardised, cross-compatible.
- **Cons:** You have to implement things like reconnection and broadcasting yourself.

### 2. **WS (for Node.js)**

- [https://github.com/websockets/ws](https://github.com/websockets/ws)
- **Use if:** You’re using Node.js and want a minimal, high-performance WebSocket server.
- **Pros:** Fast, well-maintained, easy to integrate.
- **Cons:** Lower-level API—need to build features like ping-pong, reconnection, etc.

### 3. **uWebSockets.js**

- [https://github.com/uNetworking/uWebSockets.js](https://github.com/uNetworking/uWebSockets.js)
- **Use if:** Performance is critical (e.g., high-throughput real-time apps).
- **Pros:** **Blazing fast**, very low overhead (used by Cloudflare, Valve, etc.).
- **Cons:** Slightly more complex to use; learning curve.

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
