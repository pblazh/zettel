---
aliases: 
created: 2024.07.08 11:16
updated: 2024.07.17 07:37
review: 2 weeks
tags: [note, CS, nodejs, programming]
---

# Streams in Node.js

Streams are objects that allow you to read data from a source or write data to a destination continuously.

## There are 4 types of streams in Node.js

1. **Writable:** streams to which we can write data. For example, `fs.createWriteStream()` lets us write data to a file using streams.
2. **Readable:** streams from which data can be read. For example: `fs.createReadStream()` lets us read the contents of a file.
3. **Duplex:** streams that are both Readable and Writable. For example, `net.Socket`
4. **Transform:** streams that can modify or transform the data as it is written and read. For example, in the instance of file-compression, you can write compressed data and read decompressed data to and from a file.

In a Node.js based HTTP server, `request` is a readable stream and `response` is a writable stream.

```javaScript
const Stream = require('stream')
const readableStream = new Stream.Readable()

readableStream.push('ping!')
readableStream.push('pong!')
```

The preferred way to read a stream is an [Async iteration protocol](Async%20iteration%20protocol)

```javaScript
import * as fs from 'fs';

async function logChunks(readable) {
  for await (const chunk of readable) {
    console.log(chunk);
  }
}

const readable = fs.createReadStream(
  'tmp/test.txt', {encoding: 'utf8'}
);
logChunks(readable);
```

### Creating readable streams from iterables

```javaScript
const { Readable } = require('stream');

async function * generate() {
  yield 'hello';
  yield 'streams';
}

const readable = Readable.from(generate());

readable.on('data', (chunk) => {
  console.log(chunk);
});
```

### Reading Modes

- In **flowing mode**, data is read from the underlying system automatically and provided to an application as quickly as possible using events via the EventEmitter interface.

- In **paused mode**, the `stream.read()` method must be called explicitly to read chunks of data from the stream.

#### Flow mode

```javascript
var fs = require("fs");
var data = '';

var readerStream = fs.createReadStream('file.txt'); //Create a readable stream

readerStream.setEncoding('UTF8'); // Set the encoding to be utf8. 

// Handle stream events --> data, end, and error
readerStream.on('data', function(chunk) {
   data += chunk;
});

readerStream.on('end',function() {
   console.log(data);
});

readerStream.on('error', function(err) {
   console.log(err.stack);
});

console.log("Program Ended");
```

#### Paused mode

```javascript
var fs = require('fs');
var readableStream = fs.createReadStream('file.txt');
var data = '';
var chunk;

readableStream.on('readable', function() {
    while ((chunk=readableStream.read()) != null) {
        data += chunk;
    }
});

readableStream.on('end', function() {
    console.log(data)
});
```

Streams are created in **paused** mode and switch on **flow** mode when:

- `data` event listener is attached
- `stream.resume` method is called
- `stream.pipe` method is called

When in **flow** mode to switch it back to **paused**:

- call `stream.pause` method
- call `stream.unpipe` method

## Writable stream

```javascript
var fs = require('fs');
var readableStream = fs.createReadStream('file1.txt');
var writableStream = fs.createWriteStream('file2.txt');

readableStream.setEncoding('utf8');

readableStream.on('data', function(chunk) {
    writableStream.write(chunk);
});
```

## Pipeline

Piping is a mechanism where we provide the output of one stream as the input to another stream.

```javascript
const { pipeline } = require('stream');
const fs = require('fs');
const zlib = require('zlib');

// Use the pipeline API to easily pipe a series of streams
// together and get notified when the pipeline is fully done.
// A pipeline to gzip a potentially huge video file efficiently:

pipeline(
  fs.createReadStream('The.Matrix.1080p.mkv'),
  zlib.createGzip(),
  fs.createWriteStream('The.Matrix.1080p.mkv.gz'),
  (err) => {
    if (err) {
      console.error('Pipeline failed', err);
    } else {
      console.log('Pipeline succeeded');
    }
  }
);
```

## Observable

In some way they are close to the [Observable pattern](Observable%20pattern) as readable streams support: **flatMap**, **take**, **drop** , **map**, **filter**, **reduce**, **every**, **tee**

> [!INFO] See
> [Stream powered Node APIs](Stream%20powered%20Node%20APIs.md)
