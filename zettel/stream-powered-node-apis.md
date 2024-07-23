---
aliases: 
created: 2024.07.08 11:35
updated: 2024.07.17 07:37
tags: [note]
---

# Stream powered Node APIs

Due to their advantages, many Node.js core modules provide native stream handling capabilities, most notably:

- `net.Socket` is the main node api that is stream are based on, which underlies most of the following APIs
- `process.stdin` returns a stream connected to stdin
- `process.stdout` returns a stream connected to stdout
- `process.stderr` returns a stream connected to stderr
- `fs.createReadStream()` creates a readable stream to a file
- `fs.createWriteStream()` creates a writable stream to a file
- `net.connect()` initiates a stream-based connection
- `http.request()` returns an instance of the http.ClientRequest class, which is a writable stream
- `zlib.createGzip()` compress data using gzip (a compression algorithm) into a stream
- `zlib.createGunzip()` decompress a gzip stream.
- `zlib.createDeflate()` compress data using deflate (a compression algorithm) into a stream
- `zlib.createInflate()` decompress a deflate stream

> [!INFO] See
