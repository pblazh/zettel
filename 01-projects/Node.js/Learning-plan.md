---
id: Learning-plan
aliases: []
tags: []
---

# Learning plan

## 13-Week Calendar (Sept 16 - Dec 13, 2025)

| Week   | Mo  | Tu  | We  | Th  | Fr  | Task | Topic                           |
| ------ | --- | --- | --- | --- | --- | ---- | ------------------------------- |
| **01** | X   | X   |     |     |     |      | File System                     |
| **02** |     |     |     |     |     |      | Async Programming & Events      |
| **03** |     |     |     |     |     |      | Streams & TCP Networking        |
| **04** |     |     |     |     |     |      | Core Modules & HTTPS            |
| **05** |     |     |     |     |     |      | Child Processes & Configuration |
| **06** |     |     |     |     |     |      | Worker Threads & Memory         |
| **07** |     |     |     |     |     |      | Error Handling & Logging        |
| **08** |     |     |     |     |     |      | Testing & Debugging             |
| **09** |     |     |     |     |     |      | Performance & Optimisation      |
| **10** |     |     |     |     |     |      | Clustering & Process Management |
| **11** |     |     |     |     |     |      | Advanced Networking & Security  |
| **12** |     |     |     |     |     |      | Internals & API Design          |
| **13** |     |     |     |     |     |      | Production & Deployment         |

## Week 1: File System (fs module) - Sept 16-20, 2025

- [x] **Monday:** File descriptors & basic operations _(fs.open, fs.close, fs.read, fs.write)_
  - [x] File descriptor lifecycle and management
  - [x] Synchronous vs asynchronous file operations
  - [x] Error handling in file operations
  - [x] File permissions and flags
  - **Reading:** [File System Operations in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js)
  - **Specs:** [Node.js fs module](https://nodejs.org/api/fs.html#file-descriptors)

- [x] **Tuesday:** File streams _(fs.createReadStream, fs.createWriteStream)_ & piping
  - [x] Creating readable and writable file streams
  - [x] Stream options and configuration
  - [x] Piping between streams
  - [x] Handling large files efficiently
  - **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/)
  - **Specs:** [Node.js Streams API](https://nodejs.org/api/stream.html)

- [x] **Wednesday:** Directory operations _(fs.readdir, fs.mkdir, fs.rmdir, fs.stat)_
  - [x] Reading directory contents
  - [x] Creating and removing directories
  - [x] File and directory statistics
  - [x] Recursive directory operations
  - **Reading:** [Working with Directories in Node.js](https://www.tutorialspoint.com/nodejs/nodejs_file_system.htm)
  - **Specs:** [Node.js fs module - Directory methods](https://nodejs.org/api/fs.html#fsmkdirpath-options-callback)

- [x] **Thursday:** File watching _(fs.watch, fs.watchFile)_ & change detection
  - [x] Monitoring file system changes
  - [x] Difference between watch methods
  - [x] Handling watch events
  - [x] Cross-platform considerations
  - [x] Async iterables
  - **Reading:** [File System Watching with Node.js](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)
  - **Specs:** [Node.js fs.watch](https://nodejs.org/api/fs.html#fswatchfilename-options-listener)

- [x] **Friday:** Buffers & binary data handling
  - [x] Buffer creation and manipulation
  - [x] Encoding and decoding data
  - [x] Binary data operations
  - [x] Memory management with buffers
  - **Reading:** [A Complete Guide to Buffers in Node.js](https://nodejs.org/api/fs.html#file-descriptors)
  - **Specs:** [Node.js Buffer API](https://nodejs.org/api/buffer.html)

- [ ] **Weekend:** Practical task and optional reading
  - [x] **Project: File Monitor CLI** - Monitors directory for changes, logs events with timestamps to file, shows file stats, displays first 100 bytes of text files, handles graceful shutdown
  - [ ] [Node.js File System Deep Dive](https://nodejs.org/api/stream.html)
  - [ ] [Working with the File System in Node.js](https://www.digitalocean.com/community/tutorials/how-to-work-with-files-using-the-fs-module-in-node-js)
  - [ ] [Mastering Node.js File I/O](https://medium.com/@nodejs/mastering-node-js-file-i-o-8b4a8f8b1b8a)
  - [ ] [Buffer Performance and Best Practices](https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction)

## Week 2: Async Programming & Events - Sept 23-27, 2025

- [ ] **Monday:** Promises fundamentals _(creation, chaining)_
  - [ ] Promise constructor and states, Promise.all/race/allSettled
  - [ ] Chaining with .then() and .catch()
  - [ ] Promise static methods
  - [ ] Error propagation in promise chains
  - **Reading:** [JavaScript Promises: Zero To Hero Plus Cheat Sheet](https://medium.com/@ayushnandanwar003/mastering-promises-in-node-js-a-comprehensive-guide-04dd7558a8d4)
  - **Specs:** [MDN Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

- [ ] **Tuesday:** async/await syntax, error handling & best practices
  - [ ] Converting promises to async/await
  - [ ] Try/catch with async functions
  - [ ] Parallel vs sequential execution
  - [ ] Common pitfalls and best practices
  - **Reading:** [Async/Await in Node.js – How to Master it?](https://nodejs.org/en/learn/asynchronous-work/discover-promises-in-nodejs)
  - **Specs:** [MDN async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

- [ ] **Wednesday:** Event loop phases _(timers, I/O callbacks, idle/prepare, poll, check, close)_
  - [ ] Understanding the event loop architecture
  - [ ] Six phases of the event loop
  - [ ] Process.nextTick() vs setImmediate()
  - [ ] Microtasks and macrotasks
  - **Reading:** [The Node.js Event Loop, Timers, and process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
  - **Specs:** [Node.js Event Loop Guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)

- [ ] **Thursday:** EventEmitter class & custom event-driven patterns
  - [ ] Creating custom EventEmitter instances
  - [ ] Emitting and listening to events
  - [ ] Event handling patterns
  - [ ] Memory leaks and listener management
  - **Reading:** [How to build custom Node.js event emitters](https://blog.logrocket.com/how-build-custom-node-js-event-emitters/)
  - **Specs:** [Node.js Events API](https://nodejs.org/api/events.html)

- [ ] **Friday:** Error handling patterns _(try/catch vs error-first callbacks)_
  - [ ] Error-first callback convention
  - [ ] Promise rejection handling
  - [ ] Async function error handling
  - [ ] Global error handling strategies
  - **Reading:** [Error Handling in Node.js](https://www.joyent.com/node-js/production/design/errors) - Joyent
  - **Specs:** [Node.js Error Handling](https://nodejs.org/api/errors.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Event-Driven Logger** - Custom EventEmitter-based logger with multiple log levels, async file writing, promise-based API, event filtering, and timestamp formatting
  - [ ] [Mastering Asynchronous JavaScript](https://nodejs.org/en/learn/asynchronous-work/discover-promises-in-nodejs) - Bits and Pieces
  - [ ] [Understanding the Node.js Event Loop](https://blog.logrocket.com/complete-guide-node-js-event-loop/) - LogRocket
  - [ ] [Event-Driven Architecture in Node.js](https://nodejs.org/en/learn/asynchronous-work/javascript-asynchronous-programming-and-callbacks) - Section
  - [ ] [Promise Patterns and Anti-patterns](https://pouchdb.com/2015/05/18/we-have-a-problem-with-promises.html) - PouchDB Blog

## Week 3: Streams & TCP Networking - Sept 30 - Oct 4, 2025

- [ ] **Monday:** Stream types _(Readable/Writable/Duplex/Transform)_ & implementation
  - [ ] Understanding the four stream types
  - [ ] Creating custom streams
  - [ ] Stream modes and flowing states
  - [ ] Stream composition patterns
  - **Reading:** [Node.js Streams: Everything you need to know](https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/)
  - **Specs:** [Node.js Stream API](https://nodejs.org/api/stream.html)

- [ ] **Tuesday:** Stream piping, backpressure handling & error management
  - [ ] Using .pipe() method effectively
  - [ ] Understanding and handling backpressure
  - [ ] Stream error propagation
  - [ ] Pipeline method for better error handling
  - **Reading:** [Backpressure in Node.js Streams](https://nodejs.org/api/stream.html)
  - **Specs:** [Stream Pipeline](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback)

- [ ] **Wednesday:** TCP server/client with _net_ module & connection handling
  - [ ] Creating TCP servers and clients
  - [ ] Socket connection lifecycle
  - [ ] Handling multiple connections
  - [ ] Connection pooling concepts
  - **Reading:** [Building a TCP Chat Server with Node.js](https://medium.com/@mohamed.albanna/building-a-tcp-chat-server-with-node-js-c9c7533b2bc7)
  - **Specs:** [Node.js Net API](https://nodejs.org/api/net.html)
- [ ] **Thursday:** Socket data flow, connection lifecycle & cleanup
  - [ ] Socket events and state management
  - [ ] Data transmission patterns
  - [ ] Connection termination handling
  - [ ] Resource cleanup and memory management
  - **Reading:** [TCP Socket Programming in Node.js](https://nodejs.org/api/net.html)
  - **Specs:** [Node.js Net Socket](https://nodejs.org/api/net.html#class-netsocket)
- [ ] **Friday:** UDP basics with _dgram_ module & broadcast communication
  - [ ] UDP vs TCP differences
  - [ ] Creating UDP sockets
  - [ ] Broadcast and multicast messaging
  - [ ] Error handling in UDP communication
  - **Reading:** [UDP in Node.js using dgram module](https://nodejs.org/api/dgram.html)
  - **Specs:** [Node.js dgram API](https://nodejs.org/api/dgram.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: TCP Chat & File Server** - Multi-client chat server with username registration, private messaging, file upload/download with progress tracking, and graceful connection handling
  - [ ] [The Definitive Guide to Node.js Streams](https://nodejs.org/api/stream.html)
  - [ ] [TCP vs UDP: Understanding the Difference](https://nodejs.org/api/net.html)
  - [ ] [Building Real-time Applications with Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - [ ] [Network Programming Fundamentals](https://www.tutorialspoint.com/nodejs/nodejs_net_module.htm)

## Week 4: Core Modules & HTTPS - Oct 7-11, 2025

- [ ] **Monday:** Path module _(cross-platform paths, parsing, joining)_ & OS module (system info)
  - [ ] Cross-platform path handling
  - [ ] Path parsing and manipulation
  - [ ] System information retrieval
  - [ ] Platform-specific operations
  - **Reading:** [Node.js Path Module: Working with File Paths](https://www.digitalocean.com/community/tutorials/nodejs-how-to-use__dirname)
  - **Specs:** [Node.js Path API](https://nodejs.org/api/path.html) | [Node.js OS API](https://nodejs.org/api/os.html)

- [ ] **Tuesday:** URL module _(modern parsing, URLSearchParams)_ & query string handling
  - [ ] Modern URL parsing with WHATWG URL API
  - [ ] URLSearchParams for query manipulation
  - [ ] Legacy querystring module
  - [ ] URL validation and construction
  - **Reading:** [Working with URLs in Node.js](https://nodejs.org/api/url.html)
  - **Specs:** [Node.js URL API](https://nodejs.org/api/url.html)

- [ ] **Wednesday:** Crypto module _(hashing, random bytes, encryption basics)_
  - [ ] Hash functions and message digests
  - [ ] Cryptographic random number generation
  - [ ] Basic encryption/decryption
  - [ ] HMAC and digital signatures
  - **Reading:** [Node.js Crypto Module: A Tutorial](https://nodejs.org/api/crypto.html)
  - **Specs:** [Node.js Crypto API](https://nodejs.org/api/crypto.html)

- [ ] **Thursday:** HTTPS server setup _(certificates, TLS)_ & secure connections
  - [ ] Creating HTTPS servers
  - [ ] TLS certificate management
  - [ ] SSL/TLS configuration options
  - [ ] Secure connection handling
  - **Reading:** [Create a HTTPS Server in Node.js](https://nodejs.org/api/https.html) - TutorialsPoint
  - **Specs:** [Node.js HTTPS API](https://nodejs.org/api/https.html)
- [ ] **Friday:** HTTP deep dive _(headers, status codes, request/response lifecycle)_
  - [ ] HTTP request/response anatomy
  - [ ] Header manipulation and validation
  - [ ] Status code semantics
  - [ ] Request/response lifecycle management
  - **Reading:** [Understanding HTTP in Node.js](https://blog.logrocket.com/creating-a-crud-api-with-node-express-and-grpc/)
  - **Specs:** [Node.js HTTP API](https://nodejs.org/api/http.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Secure File Server** - HTTPS server with JWT authentication, encrypted file upload/download, password hashing, rate limiting, and secure headers
  - [ ] [Node.js HTTPS and SSL/TLS Complete Guide](https://blog.logrocket.com/node-js-crypto-module-a-tutorial/)
  - [ ] [Essential Node.js Core Modules](https://www.smashingmagazine.com/2019/02/node-api-http-es6-javascript/)
  - [ ] [Cryptography in Node.js](https://nodejs.org/api/crypto.html)
  - [ ] [Building Secure Node.js Applications](https://nodeweekly.com/issues/295)

## Week 5: Child Processes & Configuration - Oct 14-18, 2025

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
  - **Reading:** [Managing Child Processes in Node.js](https://medium.com/@kunaltandon.kt/process-nexttick-vs-setimmediate-vs-settimeout-explained-wrt-different-event-loop-phases-c0506b12921d)
  - **Specs:** [Node.js Process Streams](https://nodejs.org/api/child_process.html#subprocessstdout)

- [ ] **Thursday:** Environment variables _(process.env)_ & configuration management
  - [ ] Reading and setting environment variables
  - [ ] Configuration patterns and best practices
  - [ ] Environment-specific settings
  - [ ] Security considerations for config
  - **Reading:** [Environment Variables in Node.js](https://nodejs.org/en/learn/command-line/how-to-read-environment-variables-from-nodejs)
  - **Specs:** [Node.js Process env](https://nodejs.org/api/process.html#processenv)

- [ ] **Friday:** Parallel processing patterns & worker orchestration
  - [ ] Designing parallel processing workflows
  - [ ] Load distribution strategies
  - [ ] Worker pool management
  - [ ] Task queuing and scheduling
  - **Reading:** [Parallel Processing in Node.js](https://medium.com/@V-Blaze/creating-real-time-apps-with-node-js-and-websockets-a-step-by-step-guide-98b143ce5ea1)
  - **Specs:** [Node.js Child Process Examples](https://nodejs.org/api/child_process.html#child-process-examples)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Parallel File Processor** - Batch processes files using configurable child processes, reads settings from config files and environment variables, handles IPC communication, and provides progress reporting
  - [ ] [Scaling Node.js Applications](https://blog.platformatic.dev/optimizing-nodejs-performance-v8-memory-management-and-gc-tuning)
  - [ ] [Node.js Configuration Best Practices](https://www.npmjs.com/package/config)
  - [ ] [Environment Variables Security in Node.js](https://www.w3schools.com/nodejs/nodejs_environment.asp)
  - [ ] [Process Management Patterns](https://medium.com/@abhishekbharadwaz22/demystifying-node-js-memory-management-a-deep-dive-into-v8-and-child-process-optimization-a75efae5c1c4)

## Week 6: Worker Threads & Memory - Oct 21-25, 2025

- [ ] **Monday:** Worker Threads vs Child Processes _(use cases & performance)_
  - [ ] Architectural differences and trade-offs
  - [ ] Memory sharing capabilities
  - [ ] Performance characteristics
  - [ ] Use case selection criteria
  - **Reading:** [Worker Threads vs Child Processes in Node.js](https://medium.com/@V-Blaze/creating-real-time-apps-with-node-js-and-websockets-a-step-by-step-guide-98b143ce5ea1)
  - **Specs:** [Node.js Worker Threads API](https://nodejs.org/api/worker_threads.html)

- [ ] **Tuesday:** Worker creation, data passing & SharedArrayBuffer/Atomics
  - [ ] Creating and managing worker threads
  - [ ] Message passing and data serialization
  - [ ] MessageChannel for structured communication
  - [ ] Shared memory with SharedArrayBuffer
  - [ ] Atomic operations for thread safety
  - **Reading:** [Getting Started with Node.js Worker Threads](https://www.digitalocean.com/community/tutorials/how-to-use-multithreading-in-node-js)
  - **Specs:** [SharedArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) | [MessageChannel](https://nodejs.org/api/worker_threads.html#class-messagechannel)

- [ ] **Wednesday:** CPU-bound vs I/O-bound task optimization
  - [ ] Identifying task characteristics
  - [ ] Optimization strategies for different workloads
  - [ ] Threading vs event loop decisions
  - [ ] Performance measurement and tuning
  - **Reading:** [CPU vs I/O Bound Tasks in Node.js](https://medium.com/@lanceolson/cpu-bound-vs-i-o-bound-b7b1d7d7b7c2)
  - **Specs:** [Node.js Performance Guide](https://nodejs.org/en/learn/diagnostics/profiling/using-built-in-profiler)

- [ ] **Thursday:** Memory management, garbage collection & leak detection
  - [ ] V8 memory model and heap structure
  - [ ] Garbage collection phases
  - [ ] Memory leak identification
  - [ ] Memory profiling techniques
  - **Reading:** [Memory Management in Node.js](https://blog.risingstack.com/finding-a-memory-leak-in-node-js/)
  - **Specs:** [Node.js Memory Usage](https://nodejs.org/api/process.html#processmemoryusage)

- [ ] **Friday:** Worker error handling & graceful termination
  - [ ] Error propagation between threads
  - [ ] Unhandled error management
  - [ ] Clean worker shutdown procedures
  - [ ] Resource cleanup strategies
  - **Reading:** [Error Handling in Worker Threads](https://nodejs.org/api/worker_threads.html)
  - **Specs:** [Worker Thread Events](https://nodejs.org/api/worker_threads.html#event-error)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Multi-threaded Image Processor** - Processes images using worker threads with MessageChannel communication, SharedArrayBuffer for pixel data, applies filters in parallel, monitors memory usage, handles worker errors, and provides progress tracking
  - [ ] [V8 Memory Management Deep Dive](https://nodejs.org/en/learn/diagnostics/memory/understanding-and-tuning-memory)
  - [ ] [Multithreading vs Multiprocessing in Node.js](https://medium.com/@ayushnandanwar003/mastering-promises-in-node-js-a-comprehensive-guide-04dd7558a8d4)
  - [ ] [Understanding Garbage Collection in Node.js](https://medium.com/@nagasai317/understanding-max-old-space-size-in-node-js-a-deep-dive-into-memory-management-7955e9d79ad0)
  - [ ] [SharedArrayBuffer and Atomics Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)

## Week 7: Error Handling & Logging - Oct 28 - Nov 1, 2025

- [ ] **Monday:** Async error patterns _(try/catch, unhandledRejection, uncaughtException)_
  - [ ] Async function error handling
  - [ ] Global error event handling
  - [ ] Promise rejection management
  - [ ] Error boundary patterns
  - **Reading:** [Error Handling Best Practices in Node.js](https://www.joyent.com/node-js/production/design/errors)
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
  - **Specs:** [Node.js Security Best Practices](https://nodejs.org/en/guides/security/)

- [ ] **Friday:** Error propagation & centralized error handling
  - [ ] Error middleware patterns
  - [ ] Centralized error processing
  - [ ] Error context preservation
  - [ ] Error reporting and monitoring
  - **Reading:** [Centralized Error Handling in Node.js](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [Node.js Domain Module](https://nodejs.org/api/domain.html)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Resilient Web Service** - HTTP API with centralized error handling, structured JSON logging, graceful shutdown, input validation middleware, health checks, and automatic error recovery
  - [ ] [Advanced Error Handling Strategies](https://www.joyent.com/node-js/production/design/errors)
  - [ ] [Production-Ready Logging in Node.js](https://blog.logrocket.com/node-js-logging-best-practices-essential-guide/)
  - [ ] [Graceful Shutdown Patterns](https://blog.risingstack.com/graceful-shutdown-node-js-kubernetes/)
  - [ ] [Input Validation and Security](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

## Week 8: Testing & Debugging - Nov 4-8, 2025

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
  - **Reading:** [Complete Guide to package.json](https://docs.npmjs.com/creating-a-package-json-file/)
  - **Specs:** [NPM package.json](https://docs.npmjs.com/creating-a-package-json-file/)

- [ ] **Wednesday:** Debugging tools _(node inspect, Chrome DevTools inspector)_
  - [ ] Command-line debugging with node inspect
  - [ ] Visual debugging with Chrome DevTools
  - [ ] Breakpoint management
  - [ ] Variable inspection techniques
  - **Reading:** [Debugging Node.js Applications](https://nodejs.org/en/learn/diagnostics/debugging/debugging-getting-started)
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
  - [ ] [Package.json Complete Reference](https://docs.npmjs.com/creating-a-package-json-file/)
  - [ ] [Chrome DevTools for Node.js](https://nodejs.org/en/learn/diagnostics/debugging/debugging-getting-started)

## Week 9: Performance & Optimization - Nov 11-15, 2025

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
  - **Reading:** [Profiling Node.js Applications](https://nodejs.org/en/learn/diagnostics/profiling/using-built-in-profiler)
  - **Specs:** [Node.js Inspector Profiling](https://nodejs.org/api/inspector.html)

- [ ] **Wednesday:** Async operation optimization & bottleneck identification
  - [ ] Async bottleneck identification
  - [ ] Promise performance patterns
  - [ ] Event loop optimization
  - [ ] Concurrent operation strategies
  - **Reading:** [Node.js Performance Best Practices](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
  - **Specs:** [Node.js Performance Best Practices](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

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

## Week 10: Clustering & Process Management - Nov 18-22, 2025

- [ ] **Monday:** Process module _(system info, environment, lifecycle management)_
  - [ ] Process information and metrics
  - [ ] Environment variable management
  - [ ] Process lifecycle events
  - [ ] Resource usage monitoring
  - **Reading:** [Understanding the Node.js Process Object](https://www.digitalocean.com/community/tutorials/how-to-use-the-node-js-repl)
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

## Week 11: Advanced Networking & Security - Nov 25-29, 2025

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

- [ ] **Wednesday:** WebSocket implementation _(pure Node.js, upgrade events, protocols)_
  - [ ] HTTP upgrade mechanism
  - [ ] WebSocket protocol implementation
  - [ ] Frame parsing and construction
  - [ ] Protocol negotiation
  - **Reading:** [Building WebSockets from Scratch in Node.js](https://medium.com/@martin.sikora/node-js-websocket-simple-chat-tutorial-2def3a841b61)
  - **Specs:** [HTTP Upgrade Event](https://nodejs.org/api/http.html#event-upgrade)

- [ ] **Thursday:** Rate limiting & request throttling _(memory-based, sliding window)_
  - [ ] Rate limiting algorithms
  - [ ] Memory-based counters
  - [ ] Sliding window implementation
  - [ ] Distributed rate limiting
  - **Reading:** [Implementing Rate Limiting in Node.js](https://blog.logrocket.com/rate-limiting-node-js/)
  - **Specs:** [Node.js Timers](https://nodejs.org/api/timers.html)
  
- [ ] **Friday:** Security practices _(CORS, validation middleware, headers, sanitization)_
  - [ ] CORS configuration and handling
  - [ ] Security header implementation
  - [ ] Input validation middleware
  - [ ] XSS and injection prevention
  - **Reading:** [Node.js Security Best Practices](https://blog.risingstack.com/node-js-security-checklist/)
  - **Specs:** [Node.js Security Guide](https://nodejs.org/en/guides/security/)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Secure WebSocket Chat** - Real-time chat server with custom WebSocket implementation, JWT authentication, rate limiting per client, message validation, CORS handling, and security headers
  - [ ] [WebSocket Security Best Practices](https://devcenter.heroku.com/articles/websocket-security)
  - [ ] [HTTP/2 Protocol Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP)
  - [ ] [API Security Checklist](https://github.com/shieldfy/API-Security-Checklist)
  - [ ] [Building Secure Real-time Apps](https://nodejs.org/en/learn/getting-started/websocket)

## Week 12: Internals & API Design - Dec 2-6, 2025

- [ ] **Monday:** Node.js internals (libuv, event loop deep dive, thread pool)
  - [ ] libuv architecture overview
  - [ ] Event loop implementation details
  - [ ] Thread pool operations
  - [ ] C++ addon integration
  - **Reading:** [Node.js Under the Hood: Event Loop and Thread Pool](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
  - **Specs:** [Node.js Architecture Guide](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

- [ ] **Tuesday:** Process lifecycle & native addon overview
  - [ ] Application lifecycle management
  - [ ] Native addon architecture
  - [ ] N-API introduction
  - [ ] Performance considerations
  - **Reading:** [Understanding Node.js Internals](https://medium.com/@malditobarbudo/understanding-node-js-internals-b6b6dde1e4c1)
  - **Specs:** [Node.js N-API](https://nodejs.org/api/n-api.html)

- [ ] **Wednesday:** Backend reliability patterns _(health checks, circuit breakers)_
  - [ ] Health endpoint implementation
  - [ ] Circuit breaker pattern
  - [ ] Retry mechanisms
  - [ ] Fault tolerance strategies
  - **Reading:** [Building Resilient Node.js Applications](https://blog.risingstack.com/designing-microservices-architecture-for-failure/)
  - **Specs:** [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

- [ ] **Thursday:** REST API design principles & HTTP best practices
  - [ ] RESTful architecture principles
  - [ ] Resource-based URL design
  - [ ] HTTP method semantics
  - [ ] API versioning strategies
  - **Reading:** [REST API Design Best Practices](https://www.freecodecamp.org/news/rest-api-design-best-practices-build-a-rest-api/)
  - **Specs:** [HTTP Methods](https://nodejs.org/api/http.html#http-methods)

- [ ] **Friday:** Middleware architecture & request/response pipeline
  - [ ] Middleware pattern implementation
  - [ ] Request/response lifecycle
  - [ ] Pipeline composition
  - [ ] Error handling middleware
  - **Reading:** [Understanding Middleware in Node.js](https://www.toptal.com/nodejs/node-js-error-handling)
  - **Specs:** [HTTP Request/Response](https://nodejs.org/api/http.html#class-httpincomingmessage)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Mini Web Framework** - Lightweight framework with URL router, middleware pipeline, authentication system, request/response helpers, static file serving, and plugin architecture using only core Node.js modules
  - [ ] [Node.js Introduction Guide](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - [ ] [Microservices Architecture](https://martinfowler.com/articles/microservices.html)
  - [ ] [API Design Guidelines](https://github.com/microsoft/api-guidelines)
  - [ ] [Resilient System Design](https://martinfowler.com/articles/microservices.html)

## Week 13: Production & Deployment - Dec 9-13, 2025

- [ ] **Monday:** Process managers _(PM2 concepts)_ & daemon management
  - [ ] Process manager benefits
  - [ ] PM2 architecture overview
  - [ ] Service management patterns
  - [ ] Process monitoring strategies
  - **Reading:** [PM2 Production Setup](https://www.digitalocean.com/community/tutorials/how-to-use-pm2-to-setup-a-node-js-production-environment-on-an-ubuntu-vps)
  - **Specs:** [Node.js Production Deployment](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

- [ ] **Tuesday:** Environment-based configuration & secrets management
  - [ ] Environment variable patterns
  - [ ] Configuration file strategies
  - [ ] Secret management best practices
  - [ ] Runtime configuration loading
  - **Reading:** [Node.js Production Guide](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
  - **Specs:** [Node.js Environment Variables](https://nodejs.org/api/process.html#processenv)

- [ ] **Wednesday:** Monitoring, health checks & log rotation
  - [ ] Application monitoring setup
  - [ ] Health check endpoints
  - [ ] Log rotation strategies
  - [ ] Metrics collection patterns
  - **Reading:** [Node.js Docker Guide](https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly)
  - **Specs:** [Node.js Diagnostics](https://nodejs.org/api/diagnostics_channel.html)

- [ ] **Thursday:** Deployment strategies & container basics _(Docker overview)_
  - [ ] Deployment pattern overview
  - [ ] Container benefits and basics
  - [ ] Docker for Node.js applications
  - [ ] Container orchestration concepts
  - **Reading:** [Deploying Node.js Applications](https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly)
  - **Specs:** [Node.js Docker Guide](https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly)

- [ ] **Friday:** Production security checklist & performance monitoring
  - [ ] Security hardening checklist
  - [ ] Performance baseline establishment
  - [ ] Continuous monitoring setup
  - [ ] Incident response planning
  - **Reading:** [Node.js Production Security](https://blog.risingstack.com/node-js-security-checklist/)
  - **Specs:** [Node.js Security Best Practices](https://nodejs.org/en/guides/security/)

- [ ] **Weekend:** Practical task and optional reading
  - [ ] **Project: Production Deployment** - Deploy previous week's framework as containerized application with Docker, environment-based configuration, structured logging, health check endpoints, process monitoring, and automated restart policies
  - [ ] [Docker for Node.js Developers](https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly)
  - [ ] [Production Deployment Strategies](https://nodejs.org/en/learn/getting-started/nodejs-with-webassembly)
  - [ ] [Container Orchestration Basics](https://kubernetes.io/docs/concepts/overview/)
  - [ ] [Node.js Production Checklist](https://github.com/goldbergyoni/nodebestpractices#-6-security-best-practices)
