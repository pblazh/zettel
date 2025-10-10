import { Server } from "node:http";

const DB = [];

function getRecord(id) {
  if (isNaN(id)) {
    return undefined;
  }
  return DB[id];
}

function storeRecord(record) {
  DB.push(record);
  return DB.length - 1;
}

function getHandler(req, res) {
  const id = parseInt(/\/(\d+)/.exec(req.url)[1]);
  const record = getRecord(id);

  if (record) {
    res.write(JSON.stringify(record));
    return res.end();
  }

  res.statusCode = 404;
  res.write(JSON.stringify({ error: "Record not found" }));
  res.end();
}

async function postHandeler(req, res) {
  const signal = AbortSignal.timeout(10_000);

  const body = await new Promise((res, rej) => {
    signal.onabort = rej;
    const chunks = [];
    req.on("data", (chunk) => {
      chunks.push(chunk);
    });
    req.on("error", (error) => {
      rej(error);
    });
    req.on("end", () => {
      res(chunks.join(""));
    });
  });

  try {
    const record = JSON.parse(body);
    const id = storeRecord(record);

    req.statusCode = 201;
    res.write(JSON.stringify({ status: "OK", id }));
    res.end();
    return;
  } catch (error) {
    res.statusCode = 400;
    res.write(JSON.stringify({ error: String(error) }));
  }

  res.statusCode = 404;
  res.write(JSON.stringify({ error: "Record not found" }));
  res.end();
}

function main() {
  const server = new Server((req, res) => {
    switch (req.method) {
      case "GET":
        getHandler(req, res);
        return;
      case "POST":
        postHandeler(req, res);
        return;
      default:
        res.statusCode = 400;
        res.write(JSON.stringify({ error: "Bad Request" }));
        res.end();
    }
  });

  process.on("SIGINT", () => {
    server.close(() => {
      process.exit(0);
    });
  });

  server.listen(8080);
}

main();
