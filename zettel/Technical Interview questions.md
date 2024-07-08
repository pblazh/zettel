---
created: 2024.06.29 04:54
updated: 2024.07.08 11:37
---

#note #job-interview

# Technical Interview questions

## Common questions

- [ ] Describe main pillars of OOP

## For application backend programmer

- [ ] What can you do with `for await`the object `request: IncomingMessage`?
- [ ] [[Async hook|What is `async hook`]]?
- [ ] What is `npm link`?
- [ ] What is `npm` `shrinkwrap` file?
- [ ] What API does it implement `nodejs/undici`?
- [ ] How to replace the node:domain API with a modern one?
- [ ] Provide best practices for error handling in asynchronous code.
- [ ] How can vulnerabilities appear in node projects? Explain the choice of XSS, Path traversal, SQL injection, CSRF? How to protect yourself from them?
- [ ] How is a race condition possible in asynchronous programming? And how to protect yourself from this?
- [ ] Give several typical design patterns for Node (based on GoF and not only) with examples.
- [ ] Give examples of the flow of abstractions (typical for a node).
- [ ] What is the easiest way to implement the Strategy pattern in JavaScript (and where to use it in a node)?
- [ ] Give an example of a pattern `Adapter`from the node's built-in libraries (there are several).
- [ ] What design pattern does `EventEmitter`?
- [ ] How are contracts `EventEmitter`and `Readable`?
- [ ] Why do we need the following fields `Error: error.cause, error.code, error.message, error.stack`?
- [ ] What approaches to logging are there? Their differences, pros and cons.
- [ ] Where to keep secrets? (api keys, tokens and database passwords)
- [?] [[Return await|Why do you need to `return await` inside asynchronous functions instead of returning a promise?]]
- [ ] How can you avoid blocking service from other users while processing a request from one of them?
- [ ] What to do if processing a request led to the need to terminate the process (after all, it serves many requests in parallel)?
- [ ] What programming styles and paradigms do you use in Node applications? Why?
- [ ] What is the difference between stateful and stateless approaches for Node applications? How to choose?
- [ ] How to limit endpoint throughput (number of requests per unit of time)?
- [ ] What is the danger of mix-ins for application code? (with typical examples in Node)
- [ ] How to implement an architectural boundary in Node applications?
- [ ] How to reduce code snags in Node applications?
- [ ] JSON serialisation and deserialisation can take a long time and block the stream, what should I do about it?
- [ ] How can all connections from the connection pool to the database leak and how to prevent this?
- [ ] How do you organise the data access layer?
- [ ] What is the advantage `async/await`of promises over callbacks in a node? Where is it impossible to do without callback?
- [ ] What if you need different versions of `npm` dependencies in two parts of the same application?
- [ ] What Web APIs have appeared in the node recently and why are they being pulled there?
- [ ] How to make business logic independent of the framework and the protocol through which requests come?
- [ ] Why might we need queues inside the application and external MQ systems?
- [ ] How can it be dangerous if a dependency patches global objects, classes and prototypes?
- [ ] Why do we need WebSocket, why is using socket.io a bad option in 2023, and what should we buy for WebSocket?
- [ ] What is the current state of the native test runner in Node?
- [ ] Is it possible in Node to deliver an application as a single executable file, how and why?
- [ ] What are the ways to track asynchronous contexts and are they needed at all?
- [ ] When and how should I update Node versions in projects?

# Asynchronous programming

- [ ] What is worker threads under the hood of Nodejs
- [ ] How to detect blocked event loop. How to block even look?
- [ ] How can we handle a blocked event loop to exit the blocking state from the same process?
- [ ] What are async generators and iterators, how do they work, and what are their use cases?
- [ ] How do we handle errors in async code?
- [ ] Which async abstraction supports the `captureRejections` flag, and what is it for?
- [ ] How can we avoid losing steps in the stack trace and improve debugging and understanding of control flow using async/await?
- [ ] How can we write async code with sync generators? What are the advantages and disadvantages of this approach?
- [ ] Provide examples of using `yield` in async programming. How to rewrite it in modern JavaScript?
- [ ] Describe the differences between Web Workers, Shared Workers, and Worker Threads.
- [ ] What are Worker Threads in Node, and how might we use this technique?
- [ ] How can we measure I/O operations performance and resource usage?
- [ ] What are `process.hrtime` and `process.hrtime.bigint()`, and what is the difference?
- [ ] Tell us about the following Node API: `const { performance } = require('node:perf_hooks');`
- [ ] How can we efficiently handle asynchronous API requests at the client side that return large amounts of data?
- [x] [[handle large responces|How can we efficiently handle API requests at the server side that return large amounts of data asynchronously?]]
- [ ] How can we ensure state isolation between different asynchronous requests in a single Node process?
- [ ] What is CLS (continuation local storage), and do we have a modern substitution for this async technique in Node?
- [ ] Which event loop phases are related to pending callbacks?
- [ ] How can we associate some state (collection or data structure) with the chain of async calls?
- [ ] How can we track the chain of async calls from external requests (originating from API call via HTTP, UDP, IPC, WebSocket)?
- [ ] How can we ensure safe processing of competing requests to a resource?
- [ ] Why do we need locks API, such as Web Locks?
- [ ] How can we use parallel programming primitives (semaphore, mutex, critical section, etc.) in async programming?
- [ ] Tell us about «Reactive programming» paradigm.
- [ ] What is the difference between streams and signals approaches in reactive programming?
- [ ] How can we handle and avoid deadlocks in asynchronous code?
- [ ] How can we ensure high availability in asynchronous applications?
- [ ] How can we handle asynchronous operations that depend on each other (parallel and sequential executions)?
- [x] [[Throttling vs debouncing|What are throttling and debouncing in the context of asynchronous programming?]]
- [ ] How can we shape async calls (e.g., to limit request flow to an API)?
- [ ] What abstractions implementing the `Observable` pattern do we have in JavaScript for backend and frontend?
- [ ] Describe the `Signals` approach for reactive code.
- [ ] Why are `Streams` useful to improve code semantics as a high-level abstraction?
- [ ] What is back pressure?
- [ ] What is the difference between creating a `Stream` with `extends` vs. passing `read`, `write`, or `transform` function to a revealing constructor?
- [ ] Why do we have three sets of timers: in the global context (e.g., `setTimeout`), `node:timers`, and `node:timers.promises`?
- [ ] What promisified APIs do you know, and how can we manually promisify other APIs?
- [ ] Tell us about testing of asynchronous code.
- [ ] Why can't TypeScript describe async contracts in all aspects?
- [ ] How can we prevent memory leaks in async code?
- [ ] What are the best practices for managing concurrency in JavaScript?
- [ ] How can we use async/await with `EventEmitter`?
- [ ] What is the difference between `EventEmitter` and `EventTarget`?
- [ ] What is the role of the `await` keyword in async functions?
- [ ] What happens if we use `await` with non-promise values (or expressions)?
- [ ] How can we add timeouts in async operations (including `await` syntax)?
- [ ] What are the implications of the `process.nextTick` method?
- [ ] How can we create custom async iterables and what are their use cases?
- [ ] What are the advantages and disadvantages of using third-party async libraries like `Promise` polyfills and `async.js`?
- [ ] How can we handle async code in legacy systems?
- [ ] What is the difference between asynchronous, parallel, and I/O operations?
- [ ] How can we parallelise I/O operations effectively?
- [ ] How can we ensure thread safety in async programming?
- [ ] How are `Atomics` related to asynchronous and parallel programming? What are they used for?
- [ ] How can we optimise async code for performance?
- [ ] How can we handle retries (calls, calculations, resource access) in async programming?
- [ ] What are the common pitfalls of async programming?
- [ ] How can we use async functions with `Array.prototype.map`?
- [ ] How can we debug async code effectively?
- [ ] How can we ensure data consistency in async operations?
- [ ] What are the benefits of using `async/await` over callbacks?
- [ ] Which operations can't be rewritten from callbacks to `async/await` syntax (but are possible with `Promises`)?
- [ ] Propose use cases for `AbortSignal.timeout()`. Which well-known APIs support it?
- [ ] Where and for what purposes can we use `AbortSignal.any(iterable)`?
- [ ] How can we handle errors in `Promise.all`?
- [ ] How can we chain async operations? (Please propose cases for as many contracts as you know)
- [ ] What is the role of the event loop in async programming?
- [ ] How can we handle long-running async operations? (Processes may exit, results may become obsolete, etc.)
- [ ] How can we ensure idempotency in async operations and when do we need it?
- [ ] Can we write a real-time application in JavaScript and asynchronous programming?
- [ ] How can we ensure the order of async operations? Please suggest cases in which we might experience problems.
- [ ] How can we handle async code in a high-availability system?
- [ ] What are observables and how can we use them in JavaScript?
- [ ] What are the main problems of handling state in asynchronous code in a stateful application?
- [ ] When can we use internal async queues and when do we need external queue systems?
- [ ] How can we use async functions with caching, memoization, and recalculations on state updates?
- [ ] How can we use async functions with database connections and what are the use cases?
- [ ] How can we separate async code from business logic and why might we want to do this?
- [ ] What is the impact of async code on CPU-bound vs I/O-bound operations?
- [ ] What are the security considerations in async programming?
- [ ] How can we implement a priority queue for async tasks?
- [ ] How can we use async functions with file system operations?
- [ ] How can we ensure atomicity in async operations and what for?
- [ ] What are the trade-offs between using `Promise` and `async/await`?
- [ ] What is the difference between simple async programming and the RxJS approach?
- [ ] What are async collections and how can they improve developer experience?

## For a Node system programmer

- [ ] What is new used for `Error.captureStackTrace`?
- [ ] Why is Node not single threaded? Prove that it even never was single-threaded.
- [ ] How are `node:async_hooks`and connected `AsyncLocalStorage`?
- [ ] What built-in serialisation tools in the node are similar to JSON only for binary serialisation?
- [ ] How to monitor changes in files and directories on the disk and what problems may arise with this?
- [ ] How to replace deprecated `fs.exists`and why is it cut out of the node?
- [ ] What is back pressure for streams and what problem would there be without it?
- [ ] How to protect `SharedArrayBuffer`against writing from different `worker_threads`?
- [ ] Prove that any module in a node, when loaded, is wrapped in a function and creates a closure?
- [ ] Where in the node is the Revealing constructor pattern used (open constructor, there are many such places)?
- [ ] How to override write for an instance `Writable`without creating a descendant class?
- [ ] What is the reason for slow calls from JavaScript code to addons in C, C++ or connected via N-API?
- [ ] What is `MessagePort`and `BroadcastChannel`?
- [ ] What is the difference `fs.stat, fs.fstat, fs.lstat`?
- [ ] Why is it important to follow the rule `eslint: consistent-return`given the v8 optimization?
- [ ] Why does the node have WASI and what capabilities does it give us?
- [ ] What can you do with node:vm (any examples)?
- [ ] What deprecated APIs do you know and what is the strategy for deprecating them?
- [ ] What problems, bugs and bottlenecks in Node do you know?
- [ ] Explain how one can write (or write) async `promisify`and `callbackify`?
- [ ] Why does an event loop have phases? Why is one queue not enough?
- [x] [[micro-task vs macro-task|What is the difference between micro-tasks and macro-tasks?]]
- [ ] What are the features of handling uncaught exceptions in Node?
- [ ] What is the difference between `nextTick`, `setImmediate`and `setTimeout`?
- [ ] Why do timers, sockets, servers and other similar classes have `ref()`them ?`unref()`
- [ ] Why `server.connections`did they deprecated and how can I get connections now?
- [ ] List the main cases leading to memory leaks and how to deal with it?
- [ ] How is `node:cluster`and different `node:child_process`? And when `cluster`might it become a bottleneck?
- [ ] In what cases should you disable automatic garbage collection and take it into your own hands?
- [ ] What are some ways to debug applications and when do you use them?
- [ ] How to reset the require cache for a specific library? What about ESM?
- [ ] Where do the identifiers `__dirname`and `__filename`, `require`and `import`, `fetch`and come from `Array`?
- [ ] Why should you stop using the library `node:url`?
- [ ] What scaling strategies can you suggest for applications on a node? Compare them.
- [ ] Why shouldn't you use `process.on('multipleResolves', handler)`?
- [ ] Tell us what the effect of the option `noDelay`on servers, the method `setNoDelay`on request and socket is?
- [ ] How does it work `keep-alive`in the http protocol and how can we control it from a node?
- [ ] What is the module used for `node:perf_hooks`? And can it work with workers?
- [ ] What do you think about the experimental API of iterable methods (filter, map, reduce…) for streams?
- [ ] What ways do you know to internationalise applications?
- [ ] Are you using the built-in test runner and library `node:assert`?
- [ ] What keys did you use when starting the node?
- [ ] How to dump the process's hip and what to do with it next?
- [ ] How to build a flame graph?
- [ ] Tell us about ALPN and SNI and their support in the node.
- [ ] How to implement automatic process reboot using native tools when the code changes?
- [ ] Why do we need a module called a module, namely `node:module`?
- [ ] How to work with self-signed SSL certificates? And what are the limitations of their use?
- [ ] Why is there a Web Crypto API in Node and what is the difference with `node:crypto`?
- [ ] Why does Node have a Web Streams API and what is the difference with `node:stream`?
- [ ] What are classes for `Blob`and `File`from `node:buffer`?
- [ ] What is the difference between the access rights models `module-based`and `process-based`the ?
- [ ] What and why was deprecated in `node:async_hooks`?
- [ ] What is the class for `AsyncResource`and how to use it?
- [ ] How to find calls to all deprecated APIs in a Node application?
- [ ] How to work with dependencies in single executable?
- [ ] Are you aware of problems with the native test runner in Node?
- [ ] What new JavaScript features did you get in Node when you upgraded to versions 18 and 20?

# Databases

- [ ] [[Prepared statement|What is Prepared statement?]]

> [!INFO] See
> [NodeJS-Interview-Questions](https://github.com/tshemsedinov/NodeJS-Interview-Questions)

# Archived

- [x] [[Why is middleware an anti-pattern]] 🔒 [[2024-06-29]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[What is an AbortController?]] 🔒 [[2024-06-29]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[pros and cons of splitting code into .js and .d.ts files|What are the pros and cons of splitting code into .js and separate .d.ts typings?]] 🔒 [[2024-06-30]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[node prefix|Why do I need to add the node: prefix when loading built-ins?]] 🔒 [[2024-06-30]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[synchronous vs asynchronous io|When can we use synchronous versions of file operations `node:fs` instead of asynchronous ones, and what should we look for when making such a decision?]] 🔒 [[2024-06-30]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[How does a node natively hash passwords|How does a node natively hash passwords and in what cases are dependencies needed for this?]] 🔒 [[2024-07-01]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[Singleton in nodejs|How can you create `Singleton`using a modularity system in a node?]] 🔒 [[2024-07-01]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[anti-patterns|What anti-patterns (or examples of bad style) of programming for Node can you give?]] 🔒 [[2024-07-02]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[real-time apps in node|Can we make real-time applications using Node?]] 🔒 [[2024-07-02]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[ESM|What is missing in ESM that is (supported) in CJS?]] 🔒 [[2024-07-02]] 🕸️ Node Interview questions > For a Node system programmer
- [x] [[real-time apps in node|Can we make real-time applications using Node?]] 🔒 [[2024-07-02]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[Dependency injection|What is DI (Dependency Injection) and how to implement it on a node?]] 🔒 [[2024-07-02]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[Fat controller|What is the problem with fat controllers? (with examples on the node)]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[recursive folder copy|How to copy a folder with attached files and folders using `node:fs`?]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[Nodejs weaknesses|What are the weaknesses of Node? What is bad or impossible to write on a node?]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[LTS|What is Node LTS and what does it give us?]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[CPU-RAM-IO intensive|What is the difference between cpu-intensive, ram-intensive and io-intensive tasks? Give examples.]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For a Node system programmer
- [x] [[Flag --watch|What does the flag do `--watch`?]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[Axios, Request, Node-fetch|Why we don't need Axios, Request, Node-fetch anymore?]] 🔒 [[2024-07-03]] 🕸️ Node Interview questions > For application backend programmer
- [x] [[ORM vs ODM|What is ORM and ODM?]] 🔒 [[2024-07-04]] 🕸️ Databases
- [x] [[Promise.allSettled|What is the difference between `Promise.all()` and `Promise.allSettled()`?]] 🔒 [[2024-07-04]] 🕸️ Asynchronous programming
- [x] [[catch in promises|What is the difference between `f2` and `f3` in the following expression: `promiseInstance.then(f1, f2).catch(f3)`?]] 🔒 [[2024-07-04]] 🕸️ Asynchronous programming
- [x] [[multiple catch clauses|When and why might we have multiple catch clauses: `promiseInstance.catch(f1).catch(f2).catch(f3)`?]] 🔒 [[2024-07-04]] 🕸️ Asynchronous programming
- [x] [[micro and macro tasks order|Solve the micro / macro tasks order question]] 🔒 [[2024-07-04]] 🕸️ Asynchronous programming
- [x] [[Thenable|Tell us about Thenable contract and its relation to Promise]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[Event loop blocking|How can we write code to avoid blocking the event loop?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[Callback hell|What is callback hell, and how can we avoid it?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[Catch capture async errors|When does try/catch capture async errors and when does it not?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[Cancelling async|How can we cancel async operations?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[callback vs event vs micro-task vs task|What is the difference between async contracts: callbacks, events, async/await, promises, etc.?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[async await|How are async contracts (callbacks, events, async/await, promises) related, and is it possible to eliminate older ones?]] 🔒 [[2024-07-05]] 🕸️ Asynchronous programming
- [x] [[Promise.finally|Why do we have Promise method finally, and what are its use cases?]] 🔒 [[2024-07-06]] 🕸️ Asynchronous programming
- [x] [[micro-task vs macro-task|Describe micro-tasks and macro-tasks and their relation to the event loop.]] 🔒 [[2024-07-06]] 🕸️ Asynchronous programming
- [x] [[Promise.race vs Promise.all vs Promise.allSettled|Provide use cases for `Promise.race`, `Promise.all`, and `Promise.allSettled`]] 🔒 [[2024-07-08]] 🕸️ Asynchronous programming
- [x] [[Semaphore vs Spinlock|How Semaphore is different from Spinlock]] 🔒 [[2024-07-08]] 🕸️ Asynchronous programming
- [x] [[Race condition|What is a race condition, and how can we avoid it?]] 🔒 [[2024-07-08]] 🕸️ Asynchronous programming
