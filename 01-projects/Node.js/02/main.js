const fs = require("node:fs");
const { Writable, Readable, Duplex, Transform } = require("node:stream");
const path = require("node:path");

const fsPath = path.join(__dirname, "file.csv");

function createFile() {
  return new Promise((res) => {
    const ws = fs.createWriteStream(fsPath);
    for (let i = 0; i < 1_000_000; i++) {
      ws.write(String(i));
    }
    ws.end(res);
  });
}

function createConsumer() {
  const ws = new Writable({
    write(chunk, _encoding, callback) {
      console.log(chunk.toString());
      callback();
    },
  });
  return ws;
}

function createProducer() {
  let current = "a".charCodeAt(0);
  const till = "z".charCodeAt(0);

  const ws = new Readable({
    read(_size) {
      if (current > till) {
        this.push(null);
        return;
      }
      this.push(String.fromCharCode(current));
      current += 1;
    },
  });
  return ws;
}

function createUpperTransformer() {
  return new Transform({
    transform(chunk, _encoding, callback) {
      this.push(chunk.toString().toUpperCase());
      callback();
    },
  });
}

function createDuplex() {
  let buffer = [];
  const ws = new Duplex({
    read(size) {
      console.log("read", size);
      const value = buffer.join("").toUpperCase();
      buffer.length = 0;
      this.push(value);
      this.uncork();
    },
    write(chunk, _encoding, callback) {
      console.log("chunk", chunk.toString());
      buffer.push(chunk.toString());
      callback();
    },
  });
  return ws;
}

async function main() {
  // await createFile(fsPath);
  // const rs = fs.createReadStream(fsPath);

  const producer = createProducer();
  const consumer = createConsumer();
  const transformer = createUpperTransformer();
  producer.pipe(transformer).pipe(consumer);
  // producer.resume();
}

main();
