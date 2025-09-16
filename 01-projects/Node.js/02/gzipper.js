const fs = require("node:fs");
const zlib = require("node:zlib");
const path = require("node:path");
const { Readable, Transform } = require("node:stream");

function createProducer() {
  let current = "a".charCodeAt(0);
  const till = "z".charCodeAt(0);

  const producer = new Readable({
    read(_size) {
      if (current > till) {
        this.push(null);
        return;
      }
      this.push(String.fromCharCode(current));
      current++;
    },
  });
  return producer;
}

function createToObject() {
  return new Transform({
    readableObjectMode: true,
    transform(chunk, _encoding, callback) {
      this.push({ chunk: chunk.toString() });
      callback();
    },
  });
}

function createTransformer() {
  return new Transform({
    readableObjectMode: true,
    writableObjectMode: true,
    transform(obj, _encoding, callback) {
      this.push({ chunk: obj.chunk.toUpperCase() });
      callback();
    },
  });
}

function createFromObject() {
  return new Transform({
    writableObjectMode: true,
    transform(obj, _encoding, callback) {
      this.push(JSON.stringify(Object.entries(obj)) + "\n");
      callback();
    },
  });
}

function main() {
  const producer = createProducer();

  const toObject = createToObject();
  const transformer = createTransformer();
  const fromObject = createFromObject();

  const gzipper = zlib.createGzip();

  const filename = path.join(__dirname, "file.gz");
  const fileWriter = fs.createWriteStream(filename);

  producer
    .pipe(toObject)
    .pipe(transformer)
    .pipe(fromObject)
    .pipe(gzipper)
    .pipe(fileWriter);
}

main();
