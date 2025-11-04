---
id: Learning-plan
aliases: []
tags: []
created: 2025.09.19 10:15
updated: 2025.10.28 02:41
---

# Learning plan

## 13-Week Calendar (Sept 16 - Dec 13, 2025)

| Week   | Mo  | Tu  | We  | Th  | Fr  | Task | Topic                           |
| ------ | --- | --- | --- | --- | --- | ---- | ------------------------------- |
| **01** | X   | X   | X   | X   | X   | X    | File System                     |
| **02** | X   |     |     |     |     |      | Async Programming & Events      |
| **03** |     |     |     |     |     |      | Core Modules & Net/TCP Basics   |
| **04** |     |     |     |     |     |      | Streams & Advanced Networking   |
| **05** |     |     |     |     |     |      | Child Processes & Configuration |
| **06** |     |     |     |     |     |      | Worker Threads & Memory         |
| **07** |     |     |     |     |     |      | Error Handling & Logging        |
| **08** |     |     |     |     |     |      | Testing & Debugging             |
| **09** |     |     |     |     |     |      | Real-time Communication         |
| **10** |     |     |     |     |     |      | Performance & Optimisation      |
| **11** |     |     |     |     |     |      | Clustering & Process Management |
| **12** |     |     |     |     |     |      | Advanced Networking & Security  |
| **13** |     |     |     |     |     |      | Internals, API Design & Deploy  |

## Week 1: File System (fs module) - Sept 16-20, 2025

- [x] **Monday:** File descriptors & basic operations _(fs.open, fs.close, fs.read, fs.write)_
  - [x] File descriptor lifecycle and management
  - [x] Synchronous vs asynchronous file operations
  - [x] Error handling in file operations
  - [x] File permissions and flags
  - **Reading:** [How To Work with Files using the fs Module in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js)
  - **Specs:** [File system | Node.js Documentation](https://nodejs.org/api/fs.html#file-descriptors)

- [x] **Tuesday:** File streams _(fs.createReadStream, fs.createWriteStream)_ & piping
  - [x] Creating readable and writable file streams
  - [x] Stream options and configuration
  - [x] Piping between streams
  - [x] Handling large files efficiently
  - **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/)
  - **Specs:** [Stream | Node.js Documentation](https://nodejs.org/api/stream.html)

- [x] **Wednesday:** Directory operations _(fs.readdir, fs.mkdir, fs.rmdir, fs.stat)_
  - [x] Reading directory contents
  - [x] Creating and removing directories
  - [x] File and directory statistics
  - [x] Recursive directory operations
  - **Reading:** [Node.js - File System](https://www.tutorialspoint.com/nodejs/nodejs_file_system.htm)
  - **Specs:** [File system | Node.js Documentation](https://nodejs.org/api/fs.html#fsmkdirpath-options-callback)

- [x] **Thursday:** File watching _(fs.watch, fs.watchFile)_ & change detection
  - [x] Monitoring file system changes
  - [x] Difference between watch methods
  - [x] Handling watch events
  - [x] Cross-platform considerations
  - [x] Async iterables
  - **Reading:** [File system | Node.js Documentation](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)
  - **Specs:** [File system | Node.js Documentation](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)

- [x] **Friday:** Buffers & binary data handling
  - [x] Buffer creation and manipulation
  - [x] Encoding and decoding data
  - [x] Binary data operations
  - [x] Memory management with buffers
  - **Reading:** [Buffer | Node.js Documentation](https://nodejs.org/api/buffer.html)
  - **Specs:** [Buffer | Node.js Documentation](https://nodejs.org/api/buffer.html)

- [x] **Weekend:** Practical task and optional reading
  - [x] **Project: File Monitor CLI** - Monitors directory for changes, logs events with timestamps to file, shows file stats, displays first 100 bytes of text files, handles graceful shutdown
  - [x] [How To Work with Files using the fs Module in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js)

## Week 2: Async Programming & Events - Oct 20-26, 2025

- [x] **Monday:** Generators & async generators _(function\*, yield, async iteration)_
  - [x] Generator functions and yield keyword
  - [x] Generator objects and iteration protocol
  - [x] Async generators with async function\* and yield
  - [x] for-await-of loops and async iteration
  - **Reading:** [Iterators and generators - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_Generators)
  - **Specs:** [Generator - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator)

- [x] **Tuesday:** Real-time Communication _(WebSockets, Server-Sent Events, Socket.io)_
  - [x] WebSocket protocol and implementation from scratch
  - [x] Server-Sent Events (SSE) for one-way communication
  - [x] Socket.io setup and event handling
  - [ ] Real-time data synchronization patterns
  - **Reading:** [Node.js & WebSocket — Simple chat tutorial](https://medium.com/@martin.sikora/node-js-websocket-simple-chat-tutorial-2def3a841b61)
  - **Specs:** [HTTP | Node.js Documentation](https://nodejs.org/api/http.html#event-upgrade)

- [x] **Wednesday:** Event loop phases _(timers, I/O callbacks, idle/prepare, poll, check, close)_
  - [x] Understanding the event loop architecture
  - [x] Six phases of the event loop
  - [x] Process.nextTick() vs setImmediate()
  - [x] Microtasks and macrotasks
  - **Reading:** [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
  - **Specs:** [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)

- [x] **Thursday:** EventEmitter class & custom event-driven patterns
  - [x] Creating custom EventEmitter instances
  - [x] Emitting and listening to events
  - [x] Event handling patterns
  - [x] Memory leaks and listener management
  - **Reading:** [How to build custom Node.js event emitters](https://blog.logrocket.com/how-build-custom-node-js-event-emitters/)
  - **Specs:** [Events | Node.js Documentation](https://nodejs.org/api/events.html)

- [x] **Friday:** Error handling patterns _(try/catch vs error-first callbacks)_
  - [x] Error-first callback convention
  - [x] Promise rejection handling
  - [x] Async function error handling
  - [x] Global error handling strategies
  - **Reading:** [Best Practices for Node.js Error-handling](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [Node.js Error Handling](https://nodejs.org/api/errors.html)

- [x] **Weekend:** Practical task and optional reading
  - [x] **Project: Event-Driven Logger** - Custom EventEmitter-based logger with multiple log levels, async file writing, promise-based API, event filtering, and timestamp formatting
  - [x] [Mastering Asynchronous JavaScript](https://nodejs.org/en/learn/asynchronous-work/discover-promises-in-nodejs) - Bits and Pieces
  - [x] [Understanding the Node.js Event Loop](https://blog.logrocket.com/complete-guide-node-js-event-loop/) - LogRocket
  - [x] [Promise Patterns and Anti-patterns](https://pouchdb.com/2015/05/18/we-have-a-problem-with-promises.html) - PouchDB Blog

## Week 3: Core Modules & Net/TCP Basics - Oct 27 - Nov 2, 2025

- [x] **Monday:** Net module _(TCP servers/clients, sockets, connection handling)_
  - [x] Creating TCP servers with net.createServer()
  - [x] TCP client connections with net.createConnection()
  - [x] Socket events and data handling
  - [x] Connection management and cleanup
  - **Reading:** [Node.js Net Module: TCP Networking](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm)
  - **Specs:** [Node.js Net API](https://nodejs.org/api/net.html)

- [x] **Tuesday:** URL module _(modern parsing, URLSearchParams)_ & query string handling
  - [x] Modern URL parsing with WHATWG URL API
  - [x] URLSearchParams for query manipulation
  - [x] Legacy querystring module
  - [x] URL validation and construction
  - **Reading:** [Working with URLs in Node.js](https://nodejs.org/api/url.html)
  - **Specs:** [Node.js URL API](https://nodejs.org/api/url.html)

- [x] **Wednesday:** Crypto module _(hashing, random bytes, encryption basics)_
  - [x] Hash functions and message digests
  - [x] Cryptographic random number generation
  - [x] Basic encryption/decryption
  - [x] HMAC and digital signatures
  - **Reading:** [Node.js Crypto Module: A Tutorial](https://nodejs.org/api/crypto.html)
  - **Specs:** [Node.js Crypto API](https://nodejs.org/api/crypto.html)
  
- [x] **Thursday:** HTTPS server setup _(certificates, TLS)_ & secure connections
  - [x] Creating HTTPS servers
  - [x] TLS certificate management
  - [x] SSL/TLS configuration options
  - [x] Secure connection handling
  - **Reading:** [Create a HTTPS Server in Node.js](https://nodejs.org/api/https.html)
  - **Specs:** [Node.js HTTPS API](https://nodejs.org/api/https.html)
  
- [x] **Friday:** UDP basics with _dgram_ module & broadcast communication
  - [x] UDP vs TCP differences
  - [x] Creating UDP sockets
  - [x] Broadcast and multicast messaging
  - [x] Error handling in UDP communication
  - **Reading:** [UDP in Node.js using dgram module](https://nodejs.org/api/dgram.html)
  - **Specs:** [Node.js dgram API](https://nodejs.org/api/dgram.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: TCP Chat & File Server** - Multi-client chat server with username registration, private messaging, file upload/download with progress tracking, and graceful connection handling
  - [ ] [The Definitive Guide to Node.js Streams](https://nodejs.org/api/stream.html)
  - [ ] [TCP vs UDP: Understanding the Difference](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm)
  - [ ] [Building Real-time Applications with Node.js](https://nodejs.org/en/learn/getting-started/websocket)
  - [ ] [Network Programming Fundamentals](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm)

## Week 4: Streams & Advanced Networking - Nov 3-9, 2025

- [x] **Monday:** Stream fundamentals _(readable, writable, duplex, transform)_
  - [x] Stream types and their characteristics
  - [x] Stream modes (flowing vs non-flowing)
  - [x] Stream events and lifecycle
  - [x] Error handling in streams
  - **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/)
  - **Specs:** [Stream | Node.js Documentation](https://nodejs.org/api/stream.html)

- [ ] **Tuesday:** Stream piping & pipeline _(pipe(), pipeline(), pump())_
  - [ ] Connecting streams with pipe()
  - [ ] Pipeline for complex stream workflows
  - [ ] Error handling across stream chains
  - [ ] Stream composition patterns
  - **Reading:** [Mastering Node.js Stream Piping](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback)
  - **Specs:** [Stream Pipeline](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback)

- [ ] **Wednesday:** Custom stream implementation _(extending stream classes)_
  - [ ] Creating custom readable streams
  - [ ] Writing custom writable streams
  - [ ] Building transform streams
  - [ ] Stream best practices and patterns
  - **Reading:** [Building Custom Streams in Node.js](https://nodejs.org/api/stream.html#implementing-a-readable-stream)
  - **Specs:** [Node.js Stream Implementation](https://nodejs.org/api/stream.html)

- [ ] **Thursday:** TCP networking _(servers, clients, multiplexing)_
  - [ ] TCP server implementation with net.createServer()
  - [ ] TCP client connections and communication
  - [ ] Connection multiplexing and management
  - [ ] Network protocol design
  - **Reading:** [Building a TCP Chat Server with Node.js](https://medium.com/@mohamed.albanna/building-a-tcp-chat-server-with-node-js-c9c7533b2bc7)
  - **Specs:** [Node.js Net API](https://nodejs.org/api/net.html) | [Socket Class](https://nodejs.org/api/net.html#class-netsocket)

- [ ] **Friday:** Network error handling & connection management
  - [ ] Network error types and handling
  - [ ] Connection lifecycle management
  - [ ] Timeout and keepalive configuration
  - [ ] Graceful connection termination
  - **Reading:** [Network Programming Best Practices](https://nodejs.org/api/net.html)
  - **Specs:** [Node.js Net Socket Events](https://nodejs.org/api/net.html#class-netsocket)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Stream Processing Pipeline** - Data processing pipeline with custom transform streams, file parsing/generation, real-time data transformation, error recovery, and performance monitoring
  - [ ] [Streams abortion](https://betterstack.com/community/guides/scaling-nodejs/understanding-abortcontroller/)
  - [ ] [Advanced Stream Patterns](https://nodejs.org/api/stream.html)
  - [ ] [TCP Protocol Deep Dive](https://nodejs.org/api/net.html)
  - [ ] [Network Programming Fundamentals](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm)
  - [ ] [Stream Performance Optimization](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/)

## Week 5: Child Processes & Configuration - Nov 10-16, 2025

- [ ] **Monday:** Process spawning _(exec, spawn, fork)_ & differences
  - [ ] Understanding process creation methods
  - [ ] When to use each spawning method
  - [ ] Process communication patterns
  - [ ] Performance considerations
  - **Reading:** [Node.js Child Process Spawn vs Fork vs Exec](https://www.freecodecamp.org/news/node-js-child-processes-everything-you-need-to-know-e69498fe970a/)
  - **Specs:** [Node.js Child Process API](https://nodejs.org/api/child_process.html)

- [ ] **Tuesday:** Inter-process communication (IPC) & data exchange
  - [ ] Setting up IPC channels
  - [ ] Message passing between processes
  - [ ] Serialization and data formats
  - [ ] IPC error handling
  - **Reading:** [Inter Process Communication in Node.js](https://nodejs.org/api/child_process.html#subprocesssendmessage-sendhandle-options-callback)
  - **Specs:** [Node.js IPC](https://nodejs.org/api/child_process.html#subprocesssendmessage-sendhandle-options-callback)

- [ ] **Wednesday:** Child process streams _(stdout/stderr)_ & termination handling
  - [ ] Stream handling from child processes
  - [ ] Capturing and processing output
  - [ ] Graceful process termination
  - [ ] Signal handling and cleanup
  - **Reading:** [Managing Child Process Streams](https://nodejs.org/api/child_process.html#subprocessstdout)
  - **Specs:** [Node.js Process Streams](https://nodejs.org/api/child_process.html#subprocessstdout)

- [ ] **Thursday:** Parallel processing patterns _(workflow design, load distribution)_
  - [ ] Designing parallel processing workflows
  - [ ] Load distribution strategies across processes
  - [ ] Task partitioning and chunking
  - [ ] Process coordination patterns
  - **Reading:** [Parallel Processing in Node.js](https://www.freecodecamp.org/news/node-js-child-processes-everything-you-need-to-know-e69498fe970a/)
  - **Specs:** [Node.js Child Process Examples](https://nodejs.org/api/child_process.html#child-process-examples)

- [ ] **Friday:** Configuration management _(environment variables, config files, secrets)_
  - [ ] Environment variable patterns and best practices
  - [ ] Configuration file strategies (JSON, YAML, dotenv)
  - [ ] Secret management and security
  - [ ] Runtime configuration loading and validation
  - **Reading:** [Node.js Configuration Best Practices](https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs)
  - **Specs:** [Node.js Environment Variables](https://nodejs.org/api/process.html#processenv)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Parallel File Processor** - Batch processes files using configurable child processes, reads settings from config files and environment variables, handles IPC communication, and provides progress reporting
  - [ ] [Node.js Configuration Best Practices](https://www.npmjs.com/package/config)
  - [ ] [Environment Variables Security in Node.js](https://www.w3schools.com/nodejs/nodejs_environment.asp)
  - [ ] [Process Management Patterns](https://medium.com/@abhishekbharadwaz22/demystifying-node-js-memory-management-a-deep-dive-into-v8-and-child-process-optimization-a75efae5c1c4)
  - [ ] [Child Process Communication Patterns](https://www.freecodecamp.org/news/node-js-child-processes-everything-you-need-to-know-e69498fe970a/)

## Week 6: Worker Threads & Memory - Nov 17-23, 2025

- [ ] **Monday:** Worker Threads vs Child Processes _(use cases & performance)_
  - [ ] Architectural differences and trade-offs
  - [ ] Memory sharing capabilities
  - [ ] Performance characteristics
  - [ ] Use case selection criteria
  - **Reading:** [Worker Threads vs Child Processes in Node.js](https://www.digitalocean.com/community/tutorials/how-to-use-multithreading-in-node-js)
  - **Specs:** [Node.js Worker Threads API](https://nodejs.org/api/worker_threads.html)

- [ ] **Tuesday:** Worker creation, data passing & SharedArrayBuffer/Atomics
  - [ ] Creating and managing worker threads
  - [ ] Message passing and data serialization
  - [ ] MessageChannel for structured communication
  - [ ] Shared memory with SharedArrayBuffer
  - [ ] Atomic operations for thread safety
  - **Reading:** [Getting Started with Node.js Worker Threads](https://www.digitalocean.com/community/tutorials/how-to-use-multithreading-in-node-js)
  - **Specs:** [SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) | [MessageChannel](https://nodejs.org/api/worker_threads.html#class-messagechannel)

- [ ] **Wednesday:** Memory management & V8 optimization _(garbage collection, memory profiling)_
  - [ ] V8 memory architecture overview
  - [ ] Garbage collection strategies
  - [ ] Memory profiling techniques
  - [ ] Memory leak detection and prevention
  - **Reading:** [V8 Memory Management Deep Dive](https://blog.platformatic.dev/optimizing-nodejs-performance-v8-memory-management-and-gc-tuning)
  - **Specs:** [Node.js Memory Usage](https://nodejs.org/api/process.html#processmemoryusage)

- [ ] **Thursday:** Buffer management & binary data handling
  - [ ] Buffer allocation strategies
  - [ ] Memory-efficient binary data processing
  - [ ] Buffer pools and reuse patterns
  - [ ] Large data handling techniques
  - **Reading:** [Node.js Buffer Management](https://nodejs.org/api/buffer.html)
  - **Specs:** [Buffer | Node.js Documentation](https://nodejs.org/api/buffer.html)

- [ ] **Friday:** Worker orchestration & management _(pools, queuing, scheduling)_
  - [ ] Worker pool management and lifecycle
  - [ ] Task queuing and scheduling algorithms
  - [ ] Resource allocation and throttling
  - [ ] Monitoring and health checks for workers
  - **Reading:** [Scaling Node.js Applications](https://blog.platformatic.dev/optimizing-nodejs-performance-v8-memory-management-and-gc-tuning)
  - **Specs:** [Node.js Worker Threads Events](https://nodejs.org/api/worker_threads.html#event-error)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Multi-threaded Data Processor** - CPU-intensive data processing application using worker threads, shared memory management, memory-efficient operations, and performance monitoring
  - [ ] [Advanced Memory Management](https://medium.com/@abhishekbharadwaz22/demystifying-node-js-memory-management-a-deep-dive-into-v8-and-child-process-optimization-a75efae5c1c4)
  - [ ] [Worker Threads Best Practices](https://nodejs.org/api/worker_threads.html)
  - [ ] [V8 Performance Optimization](https://blog.platformatic.dev/optimizing-nodejs-performance-v8-memory-management-and-gc-tuning)
  - [ ] [Memory Profiling in Node.js](https://medium.com/@nagasai317/understanding-max-old-space-size-in-node-js-a-deep-dive-into-memory-management-7955e9d79ad0)

## Week 7: Error Handling & Logging - Nov 24-30, 2025

- [ ] **Monday:** Async error patterns _(try/catch, unhandledRejection, uncaughtException)_
  - [ ] Async function error handling
  - [ ] Global error event handling
  - [ ] Promise rejection management
  - [ ] Error boundary patterns
  - **Reading:** [Error Handling Best Practices in Node.js](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [Node.js Error Events](https://nodejs.org/api/process.html#event-uncaughtexception)

- [ ] **Tuesday:** Process lifecycle (signals, exit codes, graceful shutdown)
  - [ ] Signal handling (SIGTERM, SIGINT)
  - [ ] Exit code conventions
  - [ ] Graceful shutdown patterns
  - [ ] Resource cleanup on termination
  - **Reading:** [Graceful Shutdown in Node.js](https://blog.risingstack.com/graceful-shutdown-node-js-kubernetes/)
  - **Specs:** [Node.js Process Signals](https://nodejs.org/api/process.html#signal-events)

- [ ] **Wednesday:** Structured logging strategies & log levels
  - [ ] Log level hierarchies
  - [ ] Structured vs unstructured logging
  - [ ] JSON logging formats
  - [ ] Log aggregation patterns
  - **Reading:** [Node.js Logging Best Practices](https://blog.logrocket.com/node-js-logging-best-practices-essential-guide/)
  - **Specs:** [Node.js Console API](https://nodejs.org/api/console.html)

- [ ] **Thursday:** Input validation & sanitization techniques
  - [ ] Data validation strategies
  - [ ] Sanitization methods
  - [ ] Schema validation
  - [ ] Security considerations
  - **Reading:** [Express Forms and Validation](https://nodejs.org/en/learn/getting-started/security-best-practices)
  - **Specs:** [Node.js Security Best Practices](https://nodejs.org/en/learn/getting-started/security-best-practices)

- [ ] **Friday:** Error propagation & centralized error handling
  - [ ] Error middleware patterns
  - [ ] Centralized error processing
  - [ ] Error context preservation
  - [ ] Error reporting and monitoring
  - **Reading:** [Centralized Error Handling in Node.js](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [Node.js Domain Module](https://nodejs.org/api/domain.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Resilient Web Service** - HTTP API with centralized error handling, structured JSON logging, graceful shutdown, input validation middleware, health checks, and automatic error recovery
  - [ ] [Advanced Error Handling Strategies](https://www.toptal.com/nodejs/node-js-error-handling)
  - [ ] [Production-Ready Logging in Node.js](https://blog.logrocket.com/node-js-logging-best-practices-essential-guide/)
  - [ ] [Graceful Shutdown Patterns](https://blog.risingstack.com/graceful-shutdown-node-js-kubernetes/)
  - [ ] [Input Validation and Security](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

## Week 8: Testing & Debugging - Dec 8-14, 2025

- [ ] **Monday:** Built-in test runner _(Node.js 18+)_ & assertion testing
  - [ ] Using node:test module
  - [ ] Writing test suites and assertions
  - [ ] Test organisation and structure
  - [ ] Mock and stub techniques
  - **Reading:** [Testing Node.js with Assert](https://www.digitalocean.com/community/tutorials/how-to-test-a-node-js-module-with-mocha-and-assert)
  - **Specs:** [Node.js Test Runner](https://nodejs.org/api/test.html)

- [ ] **Tuesday:** Package.json deep dive & NPM scripts configuration
  - [ ] Package.json anatomy and fields
  - [ ] Script lifecycle and hooks
  - [ ] Dependency management
  - [ ] Publishing and versioning
  - **Reading:** [Complete Guide to package.json](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - **Specs:** [NPM package.json](https://www.npmjs.com/package/config)

- [ ] **Wednesday:** Debugging tools _(node inspect, Chrome DevTools inspector)_
  - [ ] Command-line debugging with node inspect
  - [ ] Visual debugging with Chrome DevTools
  - [ ] Breakpoint management
  - [ ] Variable inspection techniques
  - **Reading:** [Debugging Node.js Applications](https://nodejs.org/api/debugger.html)
  - **Specs:** [Node.js Debugger](https://nodejs.org/api/debugger.html)

- [ ] **Thursday:** Advanced console methods & util.inspect for object debugging
  - [ ] Console methods beyond log
  - [ ] Object inspection and formatting
  - [ ] Performance timing
  - [ ] Debug output customization
  - **Reading:** [Console Web API Reference](https://developer.mozilla.org/en-US/docs/Web/API/console)
  - **Specs:** [Node.js Console API](https://nodejs.org/api/console.html) | [Util.inspect](https://nodejs.org/api/util.html#utilinspectobject-options)

- [ ] **Friday:** Source maps, stack traces & performance debugging
  - [ ] Source map generation and usage
  - [ ] Stack trace interpretation
  - [ ] Performance profiling
  - [ ] CPU and memory debugging
  - **Reading:** [Source Maps and Debugging in Node.js](https://nodejs.medium.com/source-maps-in-node-js-482872b56116)
  - **Specs:** [V8 Inspector API](https://nodejs.org/api/inspector.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Tested JSON API** - REST API with file-based JSON storage, comprehensive test suite using built-in test runner, debug configuration for VS Code/Chrome DevTools, and automated testing scripts
  - [ ] [Node.js Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)
  - [ ] [Debugging Node.js in Production](https://blog.risingstack.com/post-mortem-diagnostics-debugging-node-js-at-scale/)
  - [ ] [Package.json Complete Reference](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - [ ] [Chrome DevTools for Node.js](https://nodejs.org/api/debugger.html)

## Week 9: Real-time Communication - Dec 15-21, 2025

- [ ] **Monday:** WebSocket protocol implementation _(handshake, frames, protocol details)_
  - [ ] HTTP upgrade mechanism for WebSockets
  - [ ] WebSocket frame structure and parsing
  - [ ] Protocol negotiation and extensions
  - [ ] Connection lifecycle management
  - **Reading:** [Node.js & WebSocket — Simple chat tutorial](https://medium.com/@martin.sikora/node-js-websocket-simple-chat-tutorial-2def3a841b61)
  - **Specs:** [HTTP Upgrade Event](https://nodejs.org/api/http.html#event-upgrade)

- [ ] **Tuesday:** Server-Sent Events (SSE) _(unidirectional real-time data)_
  - [ ] SSE protocol and implementation
  - [ ] Event stream formatting
  - [ ] Client connection management
  - [ ] Real-time data broadcasting
  - **Reading:** [Real-time Apps with Node.js and WebSockets](https://medium.com/@V-Blaze/creating-real-time-apps-with-node-js-and-websockets-a-step-by-step-guide-98b143ce5ea1)
  - **Specs:** [Node.js WebSocket Guide](https://nodejs.org/en/learn/getting-started/websocket)

- [ ] **Wednesday:** Real-time messaging patterns _(pub/sub, message queuing)_
  - [ ] Publisher-subscriber pattern implementation
  - [ ] Message queue architectures
  - [ ] Event-driven messaging systems
  - [ ] Message persistence and reliability
  - **Reading:** [Event-Driven Architecture in Node.js](https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks)
  - **Specs:** [Events | Node.js Documentation](https://nodejs.org/api/events.html)

- [ ] **Thursday:** Socket.io integration _(rooms, namespaces, broadcasting)_
  - [ ] Socket.io setup and configuration
  - [ ] Room and namespace management
  - [ ] Broadcasting to specific groups
  - [ ] Event handling and middleware
  - **Reading:** [Creating Real-time Apps Guide](https://medium.com/@V-Blaze/creating-real-time-apps-with-node-js-and-websockets-a-step-by-step-guide-98b143ce5ea1)
  - **Specs:** [Node.js WebSocket Implementation](https://nodejs.org/en/learn/getting-started/websocket)

- [ ] **Friday:** Connection scaling & load balancing _(horizontal scaling, sticky sessions)_
  - [ ] WebSocket connection scaling strategies
  - [ ] Sticky session implementation
  - [ ] Load balancer configuration
  - [ ] Connection state synchronization
  - **Reading:** [Scaling Real-time Applications](https://nodejs.org/en/learn/getting-started/websocket)
  - **Specs:** [Node.js Cluster Module](https://nodejs.org/api/cluster.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Real-time Collaboration Platform** - Multi-room chat application with WebSocket implementation, user presence tracking, message persistence, real-time document editing, and connection recovery
  - [ ] [WebSocket Security Best Practices](https://devcenter.heroku.com/articles/websocket-security)
  - [ ] [Real-time Application Architecture](https://medium.com/@V-Blaze/creating-real-time-apps-with-node-js-and-websockets-a-step-by-step-guide-98b143ce5ea1)
  - [ ] [Building Scalable Real-time Systems](https://nodejs.org/en/learn/getting-started/websocket)
  - [ ] [Event-Driven Architecture Patterns](https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks)

## Week 10: Performance & Optimization - Dec 22-28, 2025

- [ ] **Monday:** Performance measurement _(perf_hooks, event loop delay monitoring)_
  - [ ] Performance timing APIs
  - [ ] Event loop lag measurement
  - [ ] Benchmark creation and analysis
  - [ ] Performance mark and measure
  - **Reading:** [Performance Monitoring in Node.js](https://blog.risingstack.com/measuring-http-timings-node-js/)
  - **Specs:** [Node.js Performance Hooks](https://nodejs.org/api/perf_hooks.html)

- [ ] **Tuesday:** CPU profiling & memory usage analysis
  - [ ] V8 profiler integration
  - [ ] CPU flame graphs
  - [ ] Memory heap analysis
  - [ ] Profile interpretation techniques
  - **Reading:** [Profiling Node.js Applications](https://nodejs.org/api/inspector.html)
  - **Specs:** [Node.js Inspector Profiling](https://nodejs.org/api/inspector.html)

- [ ] **Wednesday:** Async operation optimization & bottleneck identification
  - [ ] Async bottleneck identification
  - [ ] Promise performance patterns
  - [ ] Event loop optimization
  - [ ] Concurrent operation strategies
  - **Reading:** [Node.js Performance Best Practices](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
  - **Specs:** [Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

- [ ] **Thursday:** Database connection pooling concepts & caching strategies
  - [ ] Connection pool management
  - [ ] Cache implementation patterns
  - [ ] Memory vs external caching
  - [ ] Cache invalidation strategies
  - **Reading:** [Caching in Node.js with Redis](https://www.digitalocean.com/community/tutorials/how-to-implement-caching-in-node-js-using-redis)
  - **Specs:** [Node.js Cluster for Scaling](https://nodejs.org/api/cluster.html)

- [ ] **Friday:** Production performance patterns & monitoring
  - [ ] APM integration patterns
  - [ ] Key performance indicators
  - [ ] Alerting and monitoring setup
  - [ ] Performance optimization workflows
  - **Reading:** [Node.js Clustering Guide](https://kinsta.com/blog/node-js-clustering/)
  - **Specs:** [Node.js Diagnostic Reports](https://nodejs.org/api/report.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: High-Performance Data API** - Data processing API with in-memory LRU cache, performance monitoring using perf_hooks, CPU profiling integration, benchmark suite, and optimization metrics dashboard
  - [ ] [Node.js Performance Optimization Guide](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
  - [ ] [Event Loop Performance Monitoring](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
  - [ ] [Caching Strategies for Node.js](https://www.digitalocean.com/community/tutorials/how-to-implement-caching-in-node-js-using-redis)
  - [ ] [Scaling Node.js with Clustering](https://www.digitalocean.com/community/tutorials/how-to-scale-node-js-applications-with-clustering)

## Week 11: Clustering & Process Management - Dec 29, 2025 - Jan 4, 2026

- [ ] **Monday:** Process module _(system info, environment, lifecycle management)_
  - [ ] Process information and metrics
  - [ ] Environment variable management
  - [ ] Process lifecycle events
  - [ ] Resource usage monitoring
  - **Reading:** [Node.js Process Object Guide](https://nodejs.org/api/process.html)
  - **Specs:** [Node.js Process API](https://nodejs.org/api/process.html)

- [ ] **Tuesday:** Cluster module architecture & worker spawning
  - [ ] Master-worker architecture
  - [ ] Worker process creation
  - [ ] Load distribution mechanisms
  - [ ] Cluster event handling
  - **Reading:** [Why Node.js clustering is key for optimized applications](https://kinsta.com/blog/node-js-clustering/)
  - **Specs:** [Node.js Cluster API](https://nodejs.org/api/cluster.html)

- [ ] **Wednesday:** Load balancing strategies & request distribution
  - [ ] Round-robin load balancing
  - [ ] Sticky sessions handling
  - [ ] Health check implementation
  - [ ] Performance optimization
  - **Reading:** [Scaling Beyond Limits: My Hands-On Experience with Cluster Module](https://kinsta.com/blog/node-js-clustering/)
  - **Specs:** [Cluster Load Balancing](https://nodejs.org/api/cluster.html#how-it-works)

- [ ] **Thursday:** Worker lifecycle management & graceful restarts
  - [ ] Worker health monitoring
  - [ ] Automatic restart mechanisms
  - [ ] Zero-downtime deployments
  - [ ] Memory leak recovery
  - **Reading:** [Understanding Node.js Cluster: A Comprehensive Guide](https://leapcell.medium.com/understanding-node-js-cluster-a-comprehensive-guide-7f1771d658ff)
  - **Specs:** [Cluster Events](https://nodejs.org/api/cluster.html#event-disconnect)

- [ ] **Friday:** Inter-worker communication & shared state management
  - [ ] Message passing between workers
  - [ ] Shared state strategies
  - [ ] Coordination patterns
  - [ ] Data synchronisation
  - **Reading:** [Implementing Node.js Cluster for Improved Performance](https://medium.com/@mjdrehman/implementing-node-js-cluster-for-improved-performance-f800146e58e1)
  - **Specs:** [Worker Communication](https://nodejs.org/api/cluster.html#workersendmessage-sendhandle-callback)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Clustered Web Server** - Multi-process HTTP server with load balancing, shared session store, worker health monitoring, graceful restart capability, and sticky session handling
  - [ ] [Production Process Management](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps)
  - [ ] [Microservices Introduction](https://martinfowler.com/articles/microservices.html)
  - [ ] [Zero Downtime Deployments](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps)
  - [ ] [Session Management in Clustered Apps](https://nodejs.org/en/learn/getting-started/security-best-practices)

## Week 12: Advanced Networking & Security - Jan 5-11, 2026

- [ ] **Monday:** HTTP optimization _(keep-alive, connection pooling, chunked encoding)_
  - [ ] HTTP/1.1 persistent connections
  - [ ] Connection pool management
  - [ ] Transfer encoding strategies
  - [ ] Performance optimization techniques
  - **Reading:** [HTTP Methods Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
  - **Specs:** [HTTP Agent](https://nodejs.org/api/http.html#class-httpagent)

- [ ] **Tuesday:** Large file handling _(streaming uploads/downloads, multipart)_
  - [ ] Streaming file processing
  - [ ] Multipart form handling
  - [ ] Upload progress tracking
  - [ ] Memory-efficient file operations
  - **Reading:** [Handling File Uploads in Node.js](https://www.digitalocean.com/community/tutorials/nodejs-uploading-files-multer-express)
  - **Specs:** [Node.js Streams for Files](https://nodejs.org/api/fs.html#filehandlecreatereadstreamoptions)

- [ ] **Wednesday:** Rate limiting & request throttling _(memory-based, sliding window)_
  - [ ] Rate limiting algorithms
  - [ ] Memory-based counters
  - [ ] Sliding window implementation
  - [ ] Distributed rate limiting
  - **Reading:** [Implementing Rate Limiting in Node.js](https://blog.logrocket.com/rate-limiting-node-js/)
  - **Specs:** [Node.js Timers](https://nodejs.org/api/timers.html)

- [ ] **Thursday:** Security practices _(CORS, validation middleware, headers, sanitization)_
  - [ ] CORS configuration and handling
  - [ ] Security header implementation
  - [ ] Input validation middleware
  - [ ] XSS and injection prevention
  - **Reading:** [Node.js Security Best Practices](https://blog.risingstack.com/node-js-security-checklist/)
  - **Specs:** [Node.js Security Guide](https://nodejs.org/en/learn/getting-started/security-best-practices)

- [ ] **Friday:** Advanced networking patterns _(custom protocols, binary communication)_
  - [ ] Custom protocol design
  - [ ] Binary data communication
  - [ ] Protocol negotiation
  - [ ] Network efficiency optimization
  - **Reading:** [Advanced TCP/UDP Networking](https://nodejs.org/api/net.html)
  - **Specs:** [Node.js Net API](https://nodejs.org/api/net.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Secure API Gateway** - High-performance gateway with rate limiting, authentication, request routing, response caching, security headers, and monitoring dashboard
  - [ ] [WebSocket Security Best Practices](https://devcenter.heroku.com/articles/websocket-security)
  - [ ] [HTTP/2 Protocol Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP)
  - [ ] [API Security Checklist](https://github.com/shieldfy/API-Security-Checklist)
  - [ ] [Building Secure Real-time Apps](https://nodejs.org/en/learn/getting-started/websocket)

## Week 13: Internals, API Design & Deployment - Jan 12-18, 2025

- [ ] **Monday:** Node.js internals _(libuv, event loop deep dive, thread pool)_
  - [ ] libuv architecture overview
  - [ ] Event loop implementation details
  - [ ] Thread pool operations
  - [ ] C++ addon integration
  - **Reading:** [Node.js Under the Hood: Event Loop and Thread Pool](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
  - **Specs:** [Node.js Architecture Guide](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

- [ ] **Tuesday:** REST API design principles & HTTP best practices
  - [ ] RESTful architecture principles
  - [ ] Resource-based URL design
  - [ ] HTTP method semantics
  - [ ] API versioning strategies
  - **Reading:** [REST API Design Best Practices](https://www.freecodecamp.org/news/rest-api-design-best-practices-build-a-rest-api/)
  - **Specs:** [HTTP Methods](https://nodejs.org/api/http.html#http-methods)

- [ ] **Wednesday:** Middleware architecture & request/response pipeline
  - [ ] Middleware pattern implementation
  - [ ] Request/response lifecycle
  - [ ] Pipeline composition
  - [ ] Error handling middleware
  - **Reading:** [Understanding Middleware in Node.js](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [HTTP Request/Response](https://nodejs.org/api/http.html#class-httpincomingmessage)

- [ ] **Thursday:** Production deployment strategies _(PM2, Docker, monitoring)_
  - [ ] Process manager benefits and PM2 setup
  - [ ] Container deployment with Docker
  - [ ] Environment-based configuration
  - [ ] Health checks and monitoring
  - **Reading:** [PM2 Production Setup](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps)
  - **Specs:** [Node.js Production Deployment](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

- [ ] **Friday:** Production security & reliability patterns
  - [ ] Security hardening checklist
  - [ ] Circuit breaker implementation
  - [ ] Health endpoint design
  - [ ] Incident response planning
  - **Reading:** [Node.js Production Security](https://blog.risingstack.com/node-js-security-checklist/)
  - **Specs:** [Node.js Security Best Practices](https://nodejs.org/en/learn/getting-started/security-best-practices)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Production Web Framework** - Complete web framework with routing, middleware pipeline, authentication, deployment configuration, monitoring endpoints, and comprehensive documentation
  - [ ] [Node.js Introduction Guide](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - [ ] [Microservices Architecture](https://martinfowler.com/articles/microservices.html)
  - [ ] [API Design Guidelines](https://github.com/microsoft/api-guidelines)
  - [ ] [Node.js Production Checklist](https://github.com/goldbergyoni/nodebestpractices#-6-security-best-practices)

## Week 14: Misk - Jan 19-25, 2026

- [ ] Read about Defer vs Async vs DomReady event
- [ ] read Semaphore vs spinlock
- [ ] Effector, MobX
- [ ] Read about TCP three way handshake
- [ ] Paging API offset / token
- [ ] What is reactor pattern in node.js
- [ ] [Asynchronous iteration](https://2ality.com/2016/10/asynchronous-iteration.html)
- [ ] [Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules)
