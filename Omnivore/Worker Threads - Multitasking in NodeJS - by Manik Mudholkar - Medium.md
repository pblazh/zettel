---
id: 44f47549-bbf0-4070-b626-778ae4df0b67
---

# Worker Threads : Multitasking in NodeJS | by Manik Mudholkar | Medium
#Omnivore

[Read on Omnivore](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699)
[Read Original](https://medium.com/@manikmudholkar831995/worker-threads-multitasking-in-nodejs-6028cdf35e9d)

## Highlights

> <mark class="omni omni-yellow">A process is a running program in the operating system. It has its own memory and cannot see nor access the memory of other running programs.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#10baf798-863c-4fe5-b6d1-b01178528d1d) 

> <mark class="omni omni-yellow">Threads are like processes which can execute one task at a time. Unlike processes, threads do not have their own memory. Instead, they reside within a process’s memory.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#d152c61c-be42-4072-8929-79725072a570) 

> <mark class="omni omni-yellow">threads can communicate with one another through message passing or sharing data in the process’s memory.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#b8a50978-3ec0-405b-abfc-ae11ab825898) 

> <mark class="omni omni-yellow">in parent.js we have</mark>
>
><mark class="omni omni-yellow"> const {Worker} = require('worker_threads');  </mark>
><mark class="omni omni-yellow"> const worker = new Worker('./worker.js', {workerData: {num: 5}});  </mark>
><mark class="omni omni-yellow"> worker.on('message', (result) => {  </mark>
><mark class="omni omni-yellow"> console.log('square of 5 is :', result);  </mark>
><mark class="omni omni-yellow"> })  </mark>
><mark class="omni omni-yellow"> worker.on("error", (msg) => {  </mark>
><mark class="omni omni-yellow">     console.log(msg);  </mark>
><mark class="omni omni-yellow">  });  </mark>
><mark class="omni omni-yellow"> console.log('hurreyy')</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#a934cc66-efb6-4f2f-a8c2-062e3f8319ce) 

> <mark class="omni omni-yellow">In worker.js</mark>
>
><mark class="omni omni-yellow"> const {parentPort, workerData} = require('worker_threads');  </mark>
><mark class="omni omni-yellow"> parentPort.postMessage(workerData.num * workerData.num)</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#ad90610a-fd03-4260-bece-13516584f50a) 

> <mark class="omni omni-yellow">What goes on under the hood?</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#d099e985-5072-4568-9297-a7e2b82c9504) 

> <mark class="omni omni-yellow">when NodeJS process is launch, it gets launched with One process, One thread, One event loop, One V8 Engine Instance, One Node.js Instance. Just like main thread, each worker will have its own instance of V8, nod, libuv instance and Event Loop within the same process.</mark>
>
><mark class="omni omni-yellow"> A V8 isolate refers to a separate entity within the chrome V8 runtime. It possesses its own JS heap and a microtask queue. This unique setup enables every Node.js worker to execute its JavaScript code in complete isolation from other workers. However, this isolation comes at a cost — the workers are unable to directly access each other’s heaps. Consequently, each worker maintains its own version of the libuv event loop, which operates independently from the event loops of other workers and the parent worker.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#43d26d27-fdcd-4684-9fba-fb44fa2dcd6b) 

> <mark class="omni omni-yellow">There’s no implicit memory sharing between the main program and the worker “thread.” Instead, an event-based messaging system is provided so values can be exchanged between the processes.</mark>
>
><mark class="omni omni-yellow"> Each worker is connected to its parent worker via a [message channel](https://nodejs.org/api/worker%5Fthreads.html#worker%5Fthreads%5Fclass%5Fmessagechannel).</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#3e4648e5-1eb7-4601-ae05-c3955eb43081) 

> <mark class="omni omni-yellow">**argv:** List of arguments which would be stringified and appended to `process.argv` in the worker.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#2a63f5f8-e1af-48bc-bb86-98eef2a60930) 

> <mark class="omni omni-yellow">**workerdata:** The data we want to pass to the worker thread. This data is cloned</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#76d68f59-3691-4ba2-bb10-fe05b95e6915) 

> <mark class="omni omni-yellow">**transferList:** Its and array of items which should`ArrayBuffer | MessagePort | FileHandle | X509Certificate | Blob`</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#425b2117-eeb2-426f-92de-86aab89032b8) 

> <mark class="omni omni-yellow">**env:** If set, specifies the initial value of `process.env`</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#67b12af6-fd3b-4d04-ba1f-eac1ee518bc2) 

> <mark class="omni omni-yellow">**resourceLimits:** An optional set of resource limits for the new JS engine instance.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#10bde84c-d9ca-40c4-8507-c24d952c79ba) 

> <mark class="omni omni-yellow">**name:** An optional `name`</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#65e12736-4152-43c6-bea0-cfe4251250ed) 

> <mark class="omni omni-yellow">const { MessageChannel } = require('node:worker_threads');</mark>
>
><mark class="omni omni-yellow"> const { port1, port2 } = new MessageChannel();  </mark>
><mark class="omni omni-yellow"> port1.on('message', (message) => console.log('received', message));  </mark>
><mark class="omni omni-yellow"> port2.postMessage({ foo: 'bar' });  </mark>
>
><mark class="omni omni-yellow"> One port is used for sending the message and other for receiving the message. Basically `port1` and `port2` are just two ends of a channel.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#b1922e15-7a70-4ae2-bbce-e445bee9c898) 

> <mark class="omni omni-yellow">Ways to pass the data between threads</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#b1f39403-80b3-4734-97ef-0dfbca64d26f) 

> <mark class="omni omni-yellow">cloning the data</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#e4ffa580-a06e-4068-88db-8d6fae62a771) 

> <mark class="omni omni-yellow">transferring the data</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#f78507f8-8fb6-449d-8461-b716e0fac5bd) 

> <mark class="omni omni-yellow">share the same data</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#9c751637-22d1-4d7e-a66a-75955afe17fc) 

> <mark class="omni omni-yellow">Atomics</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#385a0b25-bc7c-4334-81ad-65dbdd8d1188) 

> <mark class="omni omni-yellow">You cannot use it with the `new`[ operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new) or invoke the `Atomics` object as a function. All properties and methods of `Atomics` are static (just like the `Math` object).</mark>
>
><mark class="omni omni-yellow"> `Atomics.load()`:Returns the value at the specified index of the array. Kind of getter for index.  </mark>
><mark class="omni omni-yellow"> `Atomics.store():` Stores a value at the specified index of the array. Returns the value.  </mark>
><mark class="omni omni-yellow"> `Atomics.and()`/`Atomics.or()`/`Atomics.sub()`/`Atomics.xor()`/`Atomics.add()`: Bitwise operations  </mark>
><mark class="omni omni-yellow"> `Atomics.notify()`/`Atomics.wait()`: Provides ways for waiting until a certain condition becomes true and are typically used as blocking constructs.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#a05d2efd-3748-4f8b-ae4c-e9b3344c3bc2) 

> <mark class="omni omni-yellow">## **Transferring the Port**</mark>
>
><mark class="omni omni-yellow"> This typically useful when you want to pass the ports in transfer list. Now you might think why would we want to do that? Well this way you can reuse the message channels. Lets try doing this.</mark>
>
><mark class="omni omni-yellow"> In `parent.js`</mark>
>
><mark class="omni omni-yellow"> const { Worker, MessageChannel } = require('worker_threads');  </mark>
><mark class="omni omni-yellow"> const { port1, port2 } = new MessageChannel()</mark>
>
><mark class="omni omni-yellow"> const worker = new Worker('./worker.js')  </mark>
><mark class="omni omni-yellow"> port1.on("message", msg => {  </mark>
><mark class="omni omni-yellow">     console.log(`Message from worker----> ${msg}`)  </mark>
><mark class="omni omni-yellow"> })  </mark>
><mark class="omni omni-yellow"> worker.postMessage({ port: port2}, [port2])</mark>
>
><mark class="omni omni-yellow"> In `worker.js`</mark>
>
><mark class="omni omni-yellow"> const {parentPort} = require('worker_threads');  </mark>
><mark class="omni omni-yellow"> parentPort.on("message", msg => {  </mark>
><mark class="omni omni-yellow">     msg.port.postMessage('Sent Hi from using  transfered port')  </mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#5cc0eef9-950b-4106-9030-d905a3a6108a) 

> <mark class="omni omni-yellow">const dataview = new Int8Array(arrayBuffer, 0 , 16)</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#02e842f8-e35a-456c-9d60-5b4430817d37) 

> <mark class="omni omni-yellow">## **Sharing the Data using SharedArray buffer**</mark>
>
><mark class="omni omni-yellow"> Now lets try to transfer this Array buffer.  </mark>
><mark class="omni omni-yellow"> In `parent.js`</mark>
>
><mark class="omni omni-yellow"> const { Worker } = require('worker_threads');</mark>
>
><mark class="omni omni-yellow"> const worker = new Worker('./worker.js')  </mark>
><mark class="omni omni-yellow"> const sharedArrayBuffer = new SharedArrayBuffer(16)  </mark>
><mark class="omni omni-yellow"> const dataview = new Int8Array(sharedArrayBuffer, 0, 16)   </mark>
><mark class="omni omni-yellow"> console.log('In Parent Before Sharing' + dataview)  </mark>
><mark class="omni omni-yellow"> worker.postMessage(dataview)  </mark>
><mark class="omni omni-yellow"> console.log('In Parent After Sharing' + dataview)</mark>
>
><mark class="omni omni-yellow"> In `worker.js`</mark>
>
><mark class="omni omni-yellow"> const {parentPort} = require('worker_threads');  </mark>
><mark class="omni omni-yellow"> parentPort.on("message", msg => {  </mark>
><mark class="omni omni-yellow">     console.log('In worker after Sharing' + msg)  </mark>
><mark class="omni omni-yellow"> })</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#09be21ea-b910-428d-b06f-fad4aa2c995d) 

> <mark class="omni omni-yellow">Libraries like Piscina and Poolifier provide a convenient solution by handling the intricacies of managing a worker pool, allowing you to focus on more important tasks.</mark> [⤴️](https://omnivore.app/me/worker-threads-multitasking-in-node-js-by-manik-mudholkar-medium-19098001699#ab7dc761-8fe3-4943-a033-6113eea97c13) 

