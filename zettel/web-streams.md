---
aliases: 
created: 2024.07.04 09:21
updated: 2024.07.17 09:56
review: 1 week
tags: [note, job-interview, javascript]
---

# Why does Node have a Web Streams API and what is the difference with `node:stream`?

The Web Streams API in Node provides a standardised way to handle streams in web environments, while `node:stream` is specific to [Node](Node) and offers stream functionality within the Node runtime.

The [WHATWG Streams Standard](https://streams.spec.whatwg.org/) (or "web streams") defines an API for handling streaming data. It is similar to the [Node streams](Node%20streams.md)  API but emerged later and has become the "standard" API for streaming data across many JavaScript environments.

```js
const {
  ReadableStream,
} = require('node:stream/web');

const {
  setInterval: every,
} = require('node:timers/promises');


const SECOND = 1000;
let counter = 0;

const stream = new ReadableStream({
  async start(controller) {
    for await (const _ of every(SECOND))
      controller.enqueue(counter++);
  },
});

(async () => {
  for await (const value of stream)
    console.log(value);
})();
```

## Transform stream

```js
const {
  ReadableStream, TransformStream
} = require('node:stream/web')

const stream = ReadableStream.from(['a', 'b', 'c'])

const transform = new TransformStream({
  transform(chunk, controller) {
    controller.enqueue(chunk.toUpperCase());
  },
});

const transformedStream = stream.pipeThrough(transform);

```

## Writable stream

```js
import {
  WritableStream,
} from 'node:stream/web';

const stream = new WritableStream({
  write(chunk) {
    console.log(chunk);
  },
});

await stream.getWriter().write('Hello World'); 
```

Here is an example of Web Stream API usage:

```javascript
const response = await fetch('https://api.example.com/data');
const reader = response.body.getReader();

try {
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      console.log('Stream complete');
      break;
    }
    console.log('Received chunk:', value);
  }
} catch (error) {
  console.error('Error reading stream:', error);
}

```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
