---
aliases: 
created: 2024.03.28 05:03
updated: 2024.07.17 07:37
tags: [note, hint, javascript, nodejs]
---

# Node messaging

## MessageChannel

```js
const { MessageChannel } = require('node:worker_threads');
const { port1, port2 } = new MessageChannel();

port1.on('message', (message) => console.log(message));
port2.postMessage('data')
```

When post message is cloned. To transfer data without cloning use **transferList** parameter

An object can be marked as untransferable to prevent it from sending via transferList `markAsUntransferable`

```js
const { MessageChannel } = require('node:worker_threads');
const { port1, port2 } = new MessageChannel();

port1.on('message', (message) => console.log(message));

const uint8Array = new Uint8Array([ 1, 2, 3, 4 ]);
// This posts a copy of `uint8Array`:
port2.postMessage(uint8Array);
// This does not copy data, but renders `uint8Array` unusable:
port2.postMessage(uint8Array, [ uint8Array.buffer ]);
// markAsUntransferable(uint8Array);  <- prevents transferring and will cause an error

// The memory for the `sharedUint8Array` is accessible from both the
// original and the copy received by `.on('message')`:
const sharedUint8Array = new Uint8Array(new SharedArrayBuffer(4));
port2.postMessage(sharedUint8Array);
```

## Broadcast channel

```js
const {
  isMainThread,
  BroadcastChannel,
  Worker,
} = require('node:worker_threads');

const bc = new BroadcastChannel('hello');

if (isMainThread) {
  let c = 0;
  bc.onmessage = (event) => {
    console.log(event.data);
    if (++c === 10) bc.close();
  };
  for (let n = 0; n < 10; n++){
    new Worker(__filename);
  }
} else {
  bc.postMessage('hello from every worker');
  bc.close();
} 
```

> [!INFO] See
[Node workers](Node%20workers.md)
[Hints](Hints.md)
