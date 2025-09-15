---
created: 2025.09.15 10:59
updated: 2025.09.15 10:59
aliases: ["90 days plan"]
tags:
  - note
---
# Learning plan

## 13-Week Calendar (Sept 16 - Dec 13, 2025)

| Mo | Tu | We | Th | Fr | Task |
|----|----|----|----|----|------|
| . | . | . | . | . | Week 1: File System (fs module) |
| . | . | . | . | . | Week 2: Async Programming & Events |
| . | . | . | . | . | Week 3: Core Modules (Path, OS, URL) |
| . | . | . | . | . | Week 4: Network Programming |
| . | . | . | . | . | Week 5: Streams & Buffers |
| . | . | . | . | . | Week 6: Child Processes & Worker Threads |
| . | . | . | . | . | Week 7: Error Handling & Logging |
| . | . | . | . | . | Week 8: Testing & Debugging |
| . | . | . | . | . | Week 9: Performance & Optimization |
| . | . | . | . | . | Week 10: Clustering & Process Management |
| . | . | . | . | . | Week 11: Advanced Networking & Security |
| . | . | . | . | . | Week 12: Internals & API Design |
| . | . | . | . | . | Week 13: Production & Deployment |

---

## Week 1: File System (fs module) - Sept 16-20, 2025
- [ ] **Monday:** File descriptors & basic operations (`fs.open`, `fs.close`, `fs.read`, `fs.write`)
  - [ ] File descriptor lifecycle and management
  - [ ] Synchronous vs asynchronous file operations
  - [ ] Error handling in file operations
  - [ ] File permissions and flags
  
  **Reading:** [File System Operations in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js) - DigitalOcean
  **Documentation:** [Node.js fs module](https://nodejs.org/api/fs.html#file-descriptors)
---
- [ ] **Tuesday:** File streams (`fs.createReadStream`, `fs.createWriteStream`) & piping
  - [ ] Creating readable and writable file streams
  - [ ] Stream options and configuration
  - [ ] Piping between streams
  - [ ] Handling large files efficiently
  
  **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/) - FreeCodeCamp
  **Documentation:** [Node.js Streams API](https://nodejs.org/api/stream.html)

---
- [ ] **Wednesday:** Directory operations (`fs.readdir`, `fs.mkdir`, `fs.rmdir`, `fs.stat`)
  - [ ] Reading directory contents
  - [ ] Creating and removing directories
  - [ ] File and directory statistics
  - [ ] Recursive directory operations
  
  **Reading:** [Working with Directories in Node.js](https://www.tutorialspoint.com/nodejs/nodejs_file_system.htm) - TutorialsPoint
  **Documentation:** [Node.js fs module - Directory methods](https://nodejs.org/api/fs.html#fsmkdirpath-options-callback)

---
- [ ] **Thursday:** File watching (`fs.watch`, `fs.watchFile`) & change detection
  - [ ] Monitoring file system changes
  - [ ] Difference between watch methods
  - [ ] Handling watch events
  - [ ] Cross-platform considerations
  
  **Reading:** [File System Watching with Node.js](https://www.digitalocean.com/community/tutorials/nodejs-file-system-watching) - DigitalOcean
  **Documentation:** [Node.js fs.watch](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)

---
- [ ] **Friday:** Buffers & binary data handling
  - [ ] Buffer creation and manipulation
  - [ ] Encoding and decoding data
  - [ ] Binary data operations
  - [ ] Memory management with buffers
  
  **Reading:** [A Complete Guide to Buffers in Node.js](https://ruanmartinelli.com/blog/a-complete-guide-to-buffers) - Ruan Martinelli
  **Documentation:** [Node.js Buffer API](https://nodejs.org/api/buffer.html)

---
**Practical task:** 
- [ ] Build a CLI tool that watches a directory and logs changes in real time.

**Weekly Reading:**
- [ ] [Node.js File System Deep Dive](https://nodejs.org/en/guides/backpressuring-in-streams) - Node.js Guides
- [ ] [Working with the File System in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js) - DigitalOcean
- [ ] [Mastering Node.js File I/O](https://medium.com/@nodejs/mastering-node-js-file-i-o-8b4a8f8b1b8a) - Node.js Medium
- [ ] [Buffer Performance and Best Practices](https://nodejs.org/en/guides/buffer-constructor-deprecation/) - Node.js Guides
---
## Week 2: Async Programming & Events - Sept 23-27, 2025

- [ ] **Monday:** Promises fundamentals (creation, chaining, Promise.all/race/allSettled)
  - [ ] Promise constructor and states
  - [ ] Chaining with .then() and .catch()
  - [ ] Promise static methods
  - [ ] Error propagation in promise chains
  
  **Reading:** [JavaScript Promises: Zero To Hero Plus Cheat Sheet](https://medium.com/@madhavdaga/javascript-promises-zero-to-hero-plus-cheat-sheet-64d75051cffa) - Medium
  **Documentation:** [MDN Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
---
- [ ] **Tuesday:** async/await syntax, error handling & best practices
  - [ ] Converting promises to async/await
  - [ ] Try/catch with async functions
  - [ ] Parallel vs sequential execution
  - [ ] Common pitfalls and best practices
  
  **Reading:** [Async/Await in Node.js – How to Master it?](https://www.digitalocean.com/community/tutorials/nodejs-async-await) - DigitalOcean
  **Documentation:** [MDN async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
---
- [ ] **Wednesday:** Event loop phases (timers, I/O callbacks, idle/prepare, poll, check, close)
  - [ ] Understanding the event loop architecture
  - [ ] Six phases of the event loop
  - [ ] Process.nextTick() vs setImmediate()
  - [ ] Microtasks and macrotasks
  **Reading:** [The Node.js Event Loop, Timers, and process.nextTick()](https://nodejs.org/en/guides/event-loop-timers-and-nexttick) - Node.js Guides
  **Documentation:** [Node.js Event Loop Guide](https://nodejs.org/en/guides/event-loop-timers-and-nexttick)
---
- [ ] **Thursday:** EventEmitter class & custom event-driven patterns
  - [ ] Creating custom EventEmitter instances
  - [ ] Emitting and listening to events
  - [ ] Event handling patterns
  - [ ] Memory leaks and listener management
  
  **Reading:** [How to build custom Node.js event emitters](https://blog.logrocket.com/how-build-custom-node-js-event-emitters/) - LogRocket
  **Documentation:** [Node.js Events API](https://nodejs.org/api/events.html)

---
- [ ] **Friday:** Error handling patterns (try/catch vs error-first callbacks)
  - [ ] Error-first callback convention
  - [ ] Promise rejection handling
  - [ ] Async function error handling
  - [ ] Global error handling strategies
  
  **Reading:** [Error Handling in Node.js](https://www.joyent.com/node-js/production/design/errors) - Joyent
  
  **Documentation:** [Node.js Error Handling](https://nodejs.org/api/errors.html)

---
**Practical task:** 
- [ ] Implement a custom logger using `EventEmitter` and async patterns.

**Weekly Reading:**
- [ ] [Mastering Asynchronous JavaScript](https://blog.bitsrc.io/mastering-asynchronous-javascript-cb2d7b92f19e) - Bits and Pieces
- [ ] [Understanding the Node.js Event Loop](https://blog.logrocket.com/complete-guide-node-js-event-loop/) - LogRocket
- [ ] [Event-Driven Architecture in Node.js](https://www.section.io/engineering-education/event-driven-architecture-nodejs/) - Section
- [ ] [Promise Patterns and Anti-patterns](https://pouchdb.com/2015/05/18/we-have-a-problem-with-promises.html) - PouchDB Blog

---
## Week 3: Streams & TCP Networking - Sept 30 - Oct 4, 2025

- [ ] **Monday:** Stream types (Readable/Writable/Duplex/Transform) & implementation
  - [ ] Understanding the four stream types
  - [ ] Creating custom streams
  - [ ] Stream modes and flowing states
  - [ ] Stream composition patterns
  
  **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/) - FreeCodeCamp
  
  **Documentation:** [Node.js Stream API](https://nodejs.org/api/stream.html)

---
- [ ] **Tuesday:** Stream piping, backpressure handling & error management
  - [ ] Using .pipe() method effectively
  - [ ] Understanding and handling backpressure
  - [ ] Stream error propagation
  - [ ] Pipeline method for better error handling
  
  **Reading:** [Backpressure in Node.js Streams](https://nodejs.org/en/guides/backpressuring-in-streams) - Node.js Guides
  
  **Documentation:** [Stream Pipeline](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback)

---
- [ ] **Wednesday:** TCP server/client with `net` module & connection handling
  - [ ] Creating TCP servers and clients
  - [ ] Socket connection lifecycle
  - [ ] Handling multiple connections
  - [ ] Connection pooling concepts
  
  **Reading:** [Building a TCP Chat Server with Node.js](https://medium.com/@mohamed.albanna/building-a-tcp-chat-server-with-node-js-c9c7533b2bc7) - Medium
  
  **Documentation:** [Node.js Net API](https://nodejs.org/api/net.html)

---
- [ ] **Thursday:** Socket data flow, connection lifecycle & cleanup
  - [ ] Socket events and state management
  - [ ] Data transmission patterns
  - [ ] Connection termination handling
  - [ ] Resource cleanup and memory management
  
  **Reading:** [TCP Socket Programming in Node.js](https://www.tutorialspoint.com/nodejs/nodejs_tcp_socket.htm) - TutorialsPoint
  
  **Documentation:** [Node.js Net Socket](https://nodejs.org/api/net.html#class-netsocket)

---
- [ ] **Friday:** UDP basics with `dgram` module & broadcast communication
  - [ ] UDP vs TCP differences
  - [ ] Creating UDP sockets
  - [ ] Broadcast and multicast messaging
  - [ ] Error handling in UDP communication
  
  **Reading:** [UDP in Node.js using dgram module](https://www.geeksforgeeks.org/node-js-udp-datagram/) - GeeksforGeeks
  
  **Documentation:** [Node.js dgram API](https://nodejs.org/api/dgram.html)

---
**Practical task:** 
- [ ] Create a TCP chat server with streaming file transfer capabilities.

**Weekly Reading:**
- [ ] [The Definitive Guide to Node.js Streams](https://nodejs.org/en/guides/backpressuring-in-streams/) - Node.js Guides
- [ ] [TCP vs UDP: Understanding the Difference](https://www.geeksforgeeks.org/differences-between-tcp-and-udp/) - GeeksforGeeks
- [ ] [Building Real-time Applications with Node.js](https://www.toptal.com/nodejs/why-the-hell-would-i-use-node-js) - Toptal
- [ ] [Network Programming Fundamentals](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm) - TutorialsPoint

---
## Week 4: Core Modules & HTTPS - Oct 7-11, 2025

- [ ] **Monday:** Path module (cross-platform paths, parsing, joining) & OS module (system info)
  - [ ] Cross-platform path handling
  - [ ] Path parsing and manipulation
  - [ ] System information retrieval
  - [ ] Platform-specific operations
  
  **Reading:** [Node.js Path Module: Working with File Paths](https://www.digitalocean.com/community/tutorials/nodejs-how-to-use__dirname) - DigitalOcean
  
  **Documentation:** [Node.js Path API](https://nodejs.org/api/path.html) | [Node.js OS API](https://nodejs.org/api/os.html)

---
- [ ] **Tuesday:** URL module (modern parsing, URLSearchParams) & query string handling
  - [ ] Modern URL parsing with WHATWG URL API
  - [ ] URLSearchParams for query manipulation
  - [ ] Legacy querystring module
  - [ ] URL validation and construction
  
  **Reading:** [Working with URLs in Node.js](https://www.geeksforgeeks.org/node-js-url-module/) - GeeksforGeeks
  
  **Documentation:** [Node.js URL API](https://nodejs.org/api/url.html)

---
- [ ] **Wednesday:** Crypto module (hashing, random bytes, encryption basics)
  - [ ] Hash functions and message digests
  - [ ] Cryptographic random number generation
  - [ ] Basic encryption/decryption
  - [ ] HMAC and digital signatures
  
  **Reading:** [Node.js Crypto Module: A Tutorial](https://www.section.io/engineering-education/nodejs-crypto-module/) - Section
  
  **Documentation:** [Node.js Crypto API](https://nodejs.org/api/crypto.html)

---
- [ ] **Thursday:** HTTPS server setup (certificates, TLS) & secure connections
  - [ ] Creating HTTPS servers
  - [ ] TLS certificate management
  - [ ] SSL/TLS configuration options
  - [ ] Secure connection handling
  
  **Reading:** [Create a HTTPS Server in Node.js](https://www.tutorialspoint.com/nodejs/nodejs_https.htm) - TutorialsPoint
  
  **Documentation:** [Node.js HTTPS API](https://nodejs.org/api/https.html)

---
- [ ] **Friday:** HTTP deep dive (headers, status codes, request/response lifecycle)
  - [ ] HTTP request/response anatomy
  - [ ] Header manipulation and validation
  - [ ] Status code semantics
  - [ ] Request/response lifecycle management
  
  **Reading:** [Understanding HTTP in Node.js](https://blog.logrocket.com/creating-a-crud-api-with-node-express-and-grpc/) - LogRocket
  
  **Documentation:** [Node.js HTTP API](https://nodejs.org/api/http.html)

---
**Practical task:** 
- [ ] Create an HTTPS server with file upload/download and basic authentication.

**Weekly Reading:**
- [ ] [Node.js HTTPS and SSL/TLS Complete Guide](https://blog.logrocket.com/node-js-crypto-module-a-tutorial/) - LogRocket
- [ ] [Essential Node.js Core Modules](https://www.smashingmagazine.com/2019/02/node-api-http-es6-javascript/) - Smashing Magazine
- [ ] [Cryptography in Node.js](https://www.section.io/engineering-education/nodejs-crypto-module/) - Section
- [ ] [Building Secure Node.js Applications](https://nodeweekly.com/issues/295) - Node Weekly

---
## Week 5: Child Processes & Configuration - Oct 14-18, 2025

- [ ] **Monday:** Process spawning (`exec`, `spawn`, `fork`) & differences
  - [ ] Understanding process creation methods
  - [ ] When to use each spawning method
  - [ ] Process communication patterns
  - [ ] Performance considerations
  
  **Reading:** [Node.js Child Process Spawn vs Fork vs Exec](https://www.freecodecamp.org/news/node-js-child-processes-everything-you-need-to-know-e69498fe970a/) - FreeCodeCamp
  
  **Documentation:** [Node.js Child Process API](https://nodejs.org/api/child_process.html)

---
- [ ] **Tuesday:** Inter-process communication (IPC) & data exchange
  - [ ] Setting up IPC channels
  - [ ] Message passing between processes
  - [ ] Serialization and data formats
  - [ ] IPC error handling
  
  **Reading:** [Inter Process Communication in Node.js](https://www.digitalocean.com/community/tutorials/nodejs-inter-process-communication) - DigitalOcean
  
  **Documentation:** [Node.js IPC](https://nodejs.org/api/child_process.html#subprocesssendmessage-sendhandle-options-callback)

---
- [ ] **Wednesday:** Child process streams (stdout/stderr) & termination handling
  - [ ] Stream handling from child processes
  - [ ] Capturing and processing output
  - [ ] Graceful process termination
  - [ ] Signal handling and cleanup
  
  **Reading:** [Managing Child Processes in Node.js](https://blog.risingstack.com/node-js-child-processes/) - RisingStack
  
  **Documentation:** [Node.js Process Streams](https://nodejs.org/api/child_process.html#subprocessstdout)

---
- [ ] **Thursday:** Environment variables (`process.env`) & configuration management
  - [ ] Reading and setting environment variables
  - [ ] Configuration patterns and best practices
  - [ ] Environment-specific settings
  - [ ] Security considerations for config
  
  **Reading:** [Environment Variables in Node.js](https://www.twilio.com/blog/working-with-environment-variables-in-node-js-html) - Twilio
  
  **Documentation:** [Node.js Process env](https://nodejs.org/api/process.html#processenv)

---
- [ ] **Friday:** Parallel processing patterns & worker orchestration
  - [ ] Designing parallel processing workflows
  - [ ] Load distribution strategies
  - [ ] Worker pool management
  - [ ] Task queuing and scheduling
  
  **Reading:** [Parallel Processing in Node.js](https://blog.logrocket.com/parallel-processing-node-js-worker-threads/) - LogRocket
  
  **Documentation:** [Node.js Child Process Examples](https://nodejs.org/api/child_process.html#child-process-examples)

---
**Practical task:** 
- [ ] Write a parallel file processor with configurable workers and environment-based settings.

---
**Weekly Reading:**
- [ ] [Scaling Node.js Applications](https://blog.logrocket.com/how-to-optimize-node-js-performance-with-clustering/) - LogRocket
- [ ] [Node.js Configuration Best Practices](https://www.npmjs.com/package/config) - NPM Config Guide
- [ ] [Environment Variables Security in Node.js](https://www.freecodecamp.org/news/how-to-use-environment-variables-in-node-js/) - FreeCodeCamp
- [ ] [Process Management Patterns](https://blog.logrocket.com/node-js-child-processes/) - LogRocket

---
## Week 6: Worker Threads & Memory - Oct 21-25, 2025

- [ ] **Monday:** Worker Threads vs Child Processes (use cases & performance)
  - [ ] Architectural differences and trade-offs
  - [ ] Memory sharing capabilities
  - [ ] Performance characteristics
  - [ ] Use case selection criteria
  
  **Reading:** [Worker Threads vs Child Processes in Node.js](https://blog.logrocket.com/parallel-processing-node-js-worker-threads/) - LogRocket
  
  **Documentation:** [Node.js Worker Threads API](https://nodejs.org/api/worker_threads.html)

---
- [ ] **Tuesday:** Worker creation, data passing & SharedArrayBuffer/Atomics
  - [ ] Creating and managing worker threads
  - [ ] Message passing and data serialization
  - [ ] Shared memory with SharedArrayBuffer
  - [ ] Atomic operations for thread safety
  
  **Reading:** [Getting Started with Node.js Worker Threads](https://www.digitalocean.com/community/tutorials/how-to-use-multithreading-in-node-js) - DigitalOcean
  
  **Documentation:** [SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)

---
- [ ] **Wednesday:** CPU-bound vs I/O-bound task optimization
  - [ ] Identifying task characteristics
  - [ ] Optimization strategies for different workloads
  - [ ] Threading vs event loop decisions
  - [ ] Performance measurement and tuning
  
  **Reading:** [CPU vs I/O Bound Tasks in Node.js](https://medium.com/@lanceolson/cpu-bound-vs-i-o-bound-b7b1d7d7b7c2) - Medium
  
  **Documentation:** [Node.js Performance Guide](https://nodejs.org/en/guides/simple-profiling)

---
- [ ] **Thursday:** Memory management, garbage collection & leak detection
  - [ ] V8 memory model and heap structure
  - [ ] Garbage collection phases
  - [ ] Memory leak identification
  - [ ] Memory profiling techniques
  
  **Reading:** [Memory Management in Node.js](https://blog.risingstack.com/finding-a-memory-leak-in-node-js/) - RisingStack
  
  **Documentation:** [Node.js Memory Usage](https://nodejs.org/api/process.html#processmemoryusage)

---
- [ ] **Friday:** Worker error handling & graceful termination
  - [ ] Error propagation between threads
  - [ ] Unhandled error management
  - [ ] Clean worker shutdown procedures
  - [ ] Resource cleanup strategies
  
  **Reading:** [Error Handling in Worker Threads](https://nodejs.org/en/guides/worker-threads/) - Node.js Guides
  
  **Documentation:** [Worker Thread Events](https://nodejs.org/api/worker_threads.html#event-error)

---
**Practical task:** 
- [ ] Implement CPU-intensive image processing with memory optimization.

---
**Weekly Reading:**
- [ ] [V8 Memory Management Deep Dive](https://blog.appsignal.com/2020/07/01/a-deep-dive-into-v8-memory-management-and-optimization.html) - AppSignal
- [ ] [Multithreading vs Multiprocessing in Node.js](https://blog.logrocket.com/node-js-multithreading-worker-threads-why-they-matter/) - LogRocket
- [ ] [Understanding Garbage Collection in Node.js](https://blog.risingstack.com/node-js-performance-garbage-collection/) - RisingStack
- [ ] [SharedArrayBuffer and Atomics Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) - MDN

---
## Week 7: Error Handling & Logging - Oct 28 - Nov 1, 2025

- [ ] **Monday:** Async error patterns (`try/catch`, `unhandledRejection`, `uncaughtException`)
  - [ ] Async function error handling
  - [ ] Global error event handling
  - [ ] Promise rejection management
  - [ ] Error boundary patterns
  
  **Reading:** [Error Handling Best Practices in Node.js](https://www.joyent.com/node-js/production/design/errors) - Joyent
  
  **Documentation:** [Node.js Error Events](https://nodejs.org/api/process.html#event-uncaughtexception)

---
- [ ] **Tuesday:** Process lifecycle (signals, exit codes, graceful shutdown)
  - [ ] Signal handling (SIGTERM, SIGINT)
  - [ ] Exit code conventions
  - [ ] Graceful shutdown patterns
  - [ ] Resource cleanup on termination
  
  **Reading:** [Graceful Shutdown in Node.js](https://blog.risingstack.com/graceful-shutdown-node-js-kubernetes/) - RisingStack
  
  **Documentation:** [Node.js Process Signals](https://nodejs.org/api/process.html#signal-events)

---
- [ ] **Wednesday:** Structured logging strategies & log levels
  - [ ] Log level hierarchies
  - [ ] Structured vs unstructured logging
  - [ ] JSON logging formats
  - [ ] Log aggregation patterns
  
  **Reading:** [Node.js Logging Best Practices](https://blog.logrocket.com/node-js-logging-best-practices-essential-guide/) - LogRocket
  
  **Documentation:** [Node.js Console API](https://nodejs.org/api/console.html)

---
- [ ] **Thursday:** Input validation & sanitization techniques
  - [ ] Data validation strategies
  - [ ] Sanitization methods
  - [ ] Schema validation
  - [ ] Security considerations
  
  **Reading:** [Express Forms and Validation](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs/forms) - MDN
  
  **Documentation:** [Node.js Security Best Practices](https://nodejs.org/en/guides/security/)

---
- [ ] **Friday:** Error propagation & centralized error handling
  - [ ] Error middleware patterns
  - [ ] Centralized error processing
  - [ ] Error context preservation
  - [ ] Error reporting and monitoring
  
  **Reading:** [Centralized Error Handling in Node.js](https://www.digitalocean.com/community/tutorials/error-handling-in-node-js) - DigitalOcean
  
  **Documentation:** [Node.js Domain Module](https://nodejs.org/api/domain.html) (deprecated but educational)

---
**Practical task:** 
- [ ] Build a robust service with comprehensive error handling and structured logging.

---
**Weekly Reading:**
- [ ] [Advanced Error Handling Strategies](https://www.joyent.com/node-js/production/design/errors) - Joyent
- [ ] [Production-Ready Logging in Node.js](https://blog.logrocket.com/node-js-logging-best-practices-essential-guide/) - LogRocket
- [ ] [Graceful Shutdown Patterns](https://blog.risingstack.com/graceful-shutdown-node-js-kubernetes/) - RisingStack
- [ ] [Input Validation and Security](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) - OWASP

---
## Week 8: Testing & Debugging - Nov 4-8, 2025

- [ ] **Monday:** Built-in test runner (Node.js 18+) & assertion testing
  - [ ] Using node:test module
  - [ ] Writing test suites and assertions
  - [ ] Test organization and structure
  - [ ] Mock and stub techniques
  
  **Reading:** [Testing Node.js with Assert](https://www.digitalocean.com/community/tutorials/how-to-test-a-node-js-module-with-mocha-and-assert) - DigitalOcean
  
  **Documentation:** [Node.js Test Runner](https://nodejs.org/api/test.html)

---
- [ ] **Tuesday:** Package.json deep dive & NPM scripts configuration
  - [ ] Package.json anatomy and fields
  - [ ] Script lifecycle and hooks
  - [ ] Dependency management
  - [ ] Publishing and versioning
  
  **Reading:** [Complete Guide to package.json](https://www.freecodecamp.org/news/how-to-use-package-json-the-ultimate-guide/) - FreeCodeCamp
  
  **Documentation:** [NPM package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)

---
- [ ] **Wednesday:** Debugging tools (`node inspect`, Chrome DevTools inspector)
  - [ ] Command-line debugging with node inspect
  - [ ] Visual debugging with Chrome DevTools
  - [ ] Breakpoint management
  - [ ] Variable inspection techniques
  
  **Reading:** [Debugging Node.js Applications](https://nodejs.org/en/guides/debugging-getting-started) - Node.js Guides
  
  **Documentation:** [Node.js Debugger](https://nodejs.org/api/debugger.html)

---
- [ ] **Thursday:** Advanced console methods & util.inspect for object debugging
  - [ ] Console methods beyond log
  - [ ] Object inspection and formatting
  - [ ] Performance timing
  - [ ] Debug output customization
  
  **Reading:** [Console Web API Reference](https://developer.mozilla.org/en-US/docs/Web/API/Console) - MDN
  
  **Documentation:** [Node.js Console API](https://nodejs.org/api/console.html) | [Util.inspect](https://nodejs.org/api/util.html#utilinspectobject-options)

---
- [ ] **Friday:** Source maps, stack traces & performance debugging
  - [ ] Source map generation and usage
  - [ ] Stack trace interpretation
  - [ ] Performance profiling
  - [ ] CPU and memory debugging
  
  **Reading:** [Source Maps and Debugging in Node.js](https://nodejs.medium.com/source-maps-in-node-js-482872b56116) - Node.js Medium
  
  **Documentation:** [V8 Inspector API](https://nodejs.org/api/inspector.html)

---
**Practical task:** 
- [ ] Create a tested API with file-based JSON storage and comprehensive debugging setup.

---
**Weekly Reading:**
- [ ] [Node.js Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices) - Best Practices Guide
- [ ] [Debugging Node.js in Production](https://blog.risingstack.com/post-mortem-diagnostics-debugging-node-js-at-scale/) - RisingStack
- [ ] [Package.json Complete Reference](https://docs.npmjs.com/cli/v9/configuring-npm/package-json) - NPM Docs
- [ ] [Chrome DevTools for Node.js](https://nodejs.org/en/guides/debugging-getting-started/) - Node.js Guide

---
## Week 9: Performance & Optimization - Nov 11-15, 2025

- [ ] **Monday:** Performance measurement (`perf_hooks`, event loop delay monitoring)
  - [ ] Performance timing APIs
  - [ ] Event loop lag measurement
  - [ ] Benchmark creation and analysis
  - [ ] Performance mark and measure
  
  **Reading:** [Performance Monitoring in Node.js](https://blog.risingstack.com/measuring-http-timings-node-js/) - RisingStack
  
  **Documentation:** [Node.js Performance Hooks](https://nodejs.org/api/perf_hooks.html)

---
- [ ] **Tuesday:** CPU profiling & memory usage analysis
  - [ ] V8 profiler integration
  - [ ] CPU flame graphs
  - [ ] Memory heap analysis
  - [ ] Profile interpretation techniques
  
  **Reading:** [Profiling Node.js Applications](https://nodejs.org/en/guides/simple-profiling) - Node.js Guides
  
  **Documentation:** [Node.js Inspector Profiling](https://nodejs.org/api/inspector.html)

---
- [ ] **Wednesday:** Async operation optimization & bottleneck identification
  - [ ] Async bottleneck identification
  - [ ] Promise performance patterns
  - [ ] Event loop optimization
  - [ ] Concurrent operation strategies
  
  **Reading:** [Node.js Performance Best Practices](https://nodejs.org/en/guides/dont-block-the-event-loop/) - Node.js Guides
  
  **Documentation:** [Node.js Performance Best Practices](https://nodejs.org/en/guides/dont-block-the-event-loop/)

---
- [ ] **Thursday:** Database connection pooling concepts & caching strategies
  - [ ] Connection pool management
  - [ ] Cache implementation patterns
  - [ ] Memory vs external caching
  - [ ] Cache invalidation strategies
  
  **Reading:** [Caching in Node.js with Redis](https://www.digitalocean.com/community/tutorials/how-to-implement-caching-in-node-js-using-redis) - DigitalOcean
  
  **Documentation:** [Node.js Cluster for Scaling](https://nodejs.org/api/cluster.html)

---
- [ ] **Friday:** Production performance patterns & monitoring
  - [ ] APM integration patterns
  - [ ] Key performance indicators
  - [ ] Alerting and monitoring setup
  - [ ] Performance optimization workflows
  
  **Reading:** [Node.js Clustering Guide](https://kinsta.com/blog/node-js-clustering/) - Kinsta
  
  **Documentation:** [Node.js Diagnostic Reports](https://nodejs.org/api/report.html)

---
**Practical task:** 
- [ ] Profile and optimize a data-intensive application with caching.

---
**Weekly Reading:**
- [ ] [Node.js Performance Optimization Guide](https://nodejs.org/en/guides/dont-block-the-event-loop/) - Node.js Guide
- [ ] [Event Loop Performance Monitoring](https://nodejs.org/en/guides/dont-block-the-event-loop/) - Node.js Guide
- [ ] [Caching Strategies for Node.js](https://www.digitalocean.com/community/tutorials/how-to-implement-caching-in-node-js-using-redis) - DigitalOcean
- [ ] [Scaling Node.js with Clustering](https://www.digitalocean.com/community/tutorials/how-to-scale-node-js-applications-with-clustering) - DigitalOcean

---
## Week 10: Clustering & Process Management - Nov 18-22, 2025

- [ ] **Monday:** Process module (system info, environment, lifecycle management)
  - [ ] Process information and metrics
  - [ ] Environment variable management
  - [ ] Process lifecycle events
  - [ ] Resource usage monitoring
  
  **Reading:** [Understanding the Node.js Process Object](https://www.digitalocean.com/community/tutorials/how-to-use-the-node-js-repl) - DigitalOcean
  
  **Documentation:** [Node.js Process API](https://nodejs.org/api/process.html)

---
- [ ] **Tuesday:** Cluster module architecture & worker spawning
  - [ ] Master-worker architecture
  - [ ] Worker process creation
  - [ ] Load distribution mechanisms
  - [ ] Cluster event handling
  
  **Reading:** [Why Node.js clustering is key for optimized applications](https://kinsta.com/blog/node-js-clustering/) - Kinsta
  
  **Documentation:** [Node.js Cluster API](https://nodejs.org/api/cluster.html)

---
- [ ] **Wednesday:** Load balancing strategies & request distribution
  - [ ] Round-robin load balancing
  - [ ] Sticky sessions handling
  - [ ] Health check implementation
  - [ ] Performance optimization
  
  **Reading:** [Scaling Beyond Limits: My Hands-On Experience with Node.js Cluster Module](https://javascript.plainenglish.io/scaling-beyond-limits-my-hands-on-experience-with-node-js-cluster-module-4690444d00b6) - JavaScript in Plain English
  
  **Documentation:** [Cluster Load Balancing](https://nodejs.org/api/cluster.html#how-it-works)

---
- [ ] **Thursday:** Worker lifecycle management & graceful restarts
  - [ ] Worker health monitoring
  - [ ] Automatic restart mechanisms
  - [ ] Zero-downtime deployments
  - [ ] Memory leak recovery
  
  **Reading:** [Understanding Node.js Cluster: A Comprehensive Guide](https://leapcell.medium.com/understanding-node-js-cluster-a-comprehensive-guide-7f1771d658ff) - Medium
  
  **Documentation:** [Cluster Events](https://nodejs.org/api/cluster.html#event-disconnect)

---
- [ ] **Friday:** Inter-worker communication & shared state management
  - [ ] Message passing between workers
  - [ ] Shared state strategies
  - [ ] Coordination patterns
  - [ ] Data synchronization
  
  **Reading:** [Implementing Node.js Cluster for Improved Performance](https://medium.com/@mjdrehman/implementing-node-js-cluster-for-improved-performance-f800146e58e1) - Medium
  
  **Documentation:** [Worker Communication](https://nodejs.org/api/cluster.html#workersendmessage-sendhandle-callback)

---
**Practical task:** 
- [ ] Create a clustered HTTP server with basic authentication and session management.

---
**Weekly Reading:**
- [ ] [Production Process Management](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps) - DigitalOcean
- [ ] [Microservices Introduction](https://www.nginx.com/blog/introduction-to-microservices/) - NGINX
- [ ] [Zero Downtime Deployments](https://www.digitalocean.com/community/tutorials/how-to-set-up-zero-downtime-deployment-with-pm2-and-nginx-on-ubuntu) - DigitalOcean
- [ ] [Session Management in Clustered Apps](https://www.section.io/engineering-education/session-management-in-nodejs/) - Section

---
## Week 11: Advanced Networking & Security - Nov 25-29, 2025

- [ ] **Monday:** HTTP optimization (keep-alive, connection pooling, chunked encoding)
  - [ ] HTTP/1.1 persistent connections
  - [ ] Connection pool management
  - [ ] Transfer encoding strategies
  - [ ] Performance optimization techniques
  
  **Reading:** [HTTP Methods Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods) - MDN
  
  **Documentation:** [HTTP Agent](https://nodejs.org/api/http.html#class-httpagent)

---
- [ ] **Tuesday:** Large file handling (streaming uploads/downloads, multipart)
  - [ ] Streaming file processing
  - [ ] Multipart form handling
  - [ ] Upload progress tracking
  - [ ] Memory-efficient file operations
  
  **Reading:** [Handling File Uploads in Node.js](https://www.digitalocean.com/community/tutorials/nodejs-uploading-files-multer-express) - DigitalOcean
  
  **Documentation:** [Node.js Streams for Files](https://nodejs.org/api/fs.html#filehandlecreatereadstreamoptions)

---
- [ ] **Wednesday:** WebSocket implementation (pure Node.js, upgrade events, protocols)
  - [ ] HTTP upgrade mechanism
  - [ ] WebSocket protocol implementation
  - [ ] Frame parsing and construction
  - [ ] Protocol negotiation
  
  **Reading:** [Building WebSockets from Scratch in Node.js](https://medium.com/@martin.sikora/node-js-websocket-simple-chat-tutorial-2def3a841b61) - Medium
  
  **Documentation:** [HTTP Upgrade Event](https://nodejs.org/api/http.html#event-upgrade)

---
- [ ] **Thursday:** Rate limiting & request throttling (memory-based, sliding window)
  - [ ] Rate limiting algorithms
  - [ ] Memory-based counters
  - [ ] Sliding window implementation
  - [ ] Distributed rate limiting
  
  **Reading:** [Implementing Rate Limiting in Node.js](https://blog.logrocket.com/rate-limiting-node-js/) - LogRocket
  
  **Documentation:** [Node.js Timers](https://nodejs.org/api/timers.html)

---
- [ ] **Friday:** Security practices (CORS, validation middleware, headers, sanitization)
  - [ ] CORS configuration and handling
  - [ ] Security header implementation
  - [ ] Input validation middleware
  - [ ] XSS and injection prevention
  
  **Reading:** [Node.js Security Best Practices](https://blog.risingstack.com/node-js-security-checklist/) - RisingStack
  
  **Documentation:** [Node.js Security Guide](https://nodejs.org/en/guides/security/)

---
**Practical task:** 
- [ ] Implement a secure WebSocket chat server with rate limiting and validation.

---
**Weekly Reading:**
- [ ] [WebSocket Security Best Practices](https://blog.heroku.com/websockets-security) - Heroku
- [ ] [HTTP/2 Protocol Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/HTTP2) - MDN
- [ ] [API Security Checklist](https://github.com/shieldfy/API-Security-Checklist) - Shieldfy
- [ ] [Building Secure Real-time Apps](https://auth0.com/blog/real-time-apps-with-nodejs/) - Auth0

---
## Week 12: Internals & API Design - Dec 2-6, 2025

- [ ] **Monday:** Node.js internals (libuv, event loop deep dive, thread pool)
  - [ ] libuv architecture overview
  - [ ] Event loop implementation details
  - [ ] Thread pool operations
  - [ ] C++ addon integration
  
  **Reading:** [Node.js Under the Hood: Event Loop and Thread Pool](https://blog.insiderattack.net/event-loop-and-the-big-picture-nodejs-event-loop-part-1-1cb67a182810) - Insider Attack
  
  **Documentation:** [Node.js Architecture Guide](https://nodejs.org/en/guides/)

---
- [ ] **Tuesday:** Process lifecycle & native addon overview
  - [ ] Application lifecycle management
  - [ ] Native addon architecture
  - [ ] N-API introduction
  - [ ] Performance considerations
  
  **Reading:** [Understanding Node.js Internals](https://medium.com/@malditobarbudo/understanding-node-js-internals-b6b6dde1e4c1) - Medium
  
  **Documentation:** [Node.js N-API](https://nodejs.org/api/n-api.html)

---
- [ ] **Wednesday:** Backend reliability patterns (health checks, circuit breakers)
  - [ ] Health endpoint implementation
  - [ ] Circuit breaker pattern
  - [ ] Retry mechanisms
  - [ ] Fault tolerance strategies
  
  **Reading:** [Building Resilient Node.js Applications](https://blog.risingstack.com/designing-microservices-architecture-for-failure/) - RisingStack
  
  **Documentation:** [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---
- [ ] **Thursday:** REST API design principles & HTTP best practices
  - [ ] RESTful architecture principles
  - [ ] Resource-based URL design
  - [ ] HTTP method semantics
  - [ ] API versioning strategies
  
  **Reading:** [REST API Design Best Practices](https://www.freecodecamp.org/news/rest-api-design-best-practices-build-a-rest-api/) - FreeCodeCamp
  
  **Documentation:** [HTTP Methods](https://nodejs.org/api/http.html#http-methods)

---
- [ ] **Friday:** Middleware architecture & request/response pipeline
  - [ ] Middleware pattern implementation
  - [ ] Request/response lifecycle
  - [ ] Pipeline composition
  - [ ] Error handling middleware
  
  **Reading:** [Understanding Middleware in Node.js](https://www.digitalocean.com/community/tutorials/nodejs-middleware) - DigitalOcean
  
  **Documentation:** [HTTP Request/Response](https://nodejs.org/api/http.html#class-httpincomingmessage)

---
**Practical task (capstone):** 
- [ ] Build a mini backend framework (router, middleware, auth, validation, logging) using only Node.js core modules.

---
**Weekly Reading:**
- [ ] [Node.js Introduction Guide](https://nodejs.dev/learn/introduction-to-nodejs) - Node.js Dev
- [ ] [Microservices Architecture](https://martinfowler.com/articles/microservices.html) - Martin Fowler
- [ ] [API Design Guidelines](https://github.com/microsoft/api-guidelines) - Microsoft
- [ ] [Resilient System Design](https://martinfowler.com/articles/microservices.html) - Martin Fowler

---
## Week 13: Production & Deployment - Dec 9-13, 2025

- [ ] **Monday:** Process managers (PM2 concepts) & daemon management
  - [ ] Process manager benefits
  - [ ] PM2 architecture overview
  - [ ] Service management patterns
  - [ ] Process monitoring strategies
  
  **Reading:** [PM2 Production Setup](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps) - DigitalOcean
  
  **Documentation:** [Node.js Production Deployment](https://nodejs.org/en/guides/getting-started-guide/)

---
- [ ] **Tuesday:** Environment-based configuration & secrets management
  - [ ] Environment variable patterns
  - [ ] Configuration file strategies
  - [ ] Secret management best practices
  - [ ] Runtime configuration loading
  
  **Reading:** [Node.js Production Guide](https://nodejs.org/en/guides/getting-started-guide/) - Node.js Guides
  
  **Documentation:** [Node.js Environment Variables](https://nodejs.org/api/process.html#processenv)

---
- [ ] **Wednesday:** Monitoring, health checks & log rotation
  - [ ] Application monitoring setup
  - [ ] Health check endpoints
  - [ ] Log rotation strategies
  - [ ] Metrics collection patterns
  
  **Reading:** [Node.js Docker Guide](https://nodejs.org/en/guides/nodejs-docker-webapp/) - Node.js Guides
  
  **Documentation:** [Node.js Diagnostics](https://nodejs.org/api/diagnostics_channel.html)

---
- [ ] **Thursday:** Deployment strategies & container basics (Docker overview)
  - [ ] Deployment pattern overview
  - [ ] Container benefits and basics
  - [ ] Docker for Node.js applications
  - [ ] Container orchestration concepts
  
  **Reading:** [Deploying Node.js Applications](https://www.digitalocean.com/community/tutorials/how-to-deploy-a-node-js-application-on-ubuntu) - DigitalOcean
  
  **Documentation:** [Node.js Docker Guide](https://nodejs.org/en/guides/nodejs-docker-webapp/)

---
- [ ] **Friday:** Production security checklist & performance monitoring
  - [ ] Security hardening checklist
  - [ ] Performance baseline establishment
  - [ ] Continuous monitoring setup
  - [ ] Incident response planning
  
  **Reading:** [Node.js Production Security](https://blog.risingstack.com/node-js-security-checklist/) - RisingStack
  
  **Documentation:** [Node.js Security Best Practices](https://nodejs.org/en/guides/security/)

---
**Practical task:**
- [ ] Deploy your capstone project with proper logging, monitoring, and health checks.

**Weekly Reading:**
- [ ] [Docker for Node.js Developers](https://nodejs.org/en/guides/nodejs-docker-webapp/) - Node.js Guide
- [ ] [Production Deployment Strategies](https://www.digitalocean.com/community/tutorials/how-to-deploy-a-node-js-application-on-ubuntu) - DigitalOcean
- [ ] [Container Orchestration Basics](https://kubernetes.io/docs/concepts/overview/) - Kubernetes
- [ ] [Node.js Production Checklist](https://github.com/goldbergyoni/nodebestpractices#-6-security-best-practices) - Best Practices
