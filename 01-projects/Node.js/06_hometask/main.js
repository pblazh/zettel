const path = require("node:path");
const fs = require("node:fs/promises");

async function log(root, ev) {
  const contentLength = 10;

  let content = "";
  const filepath = path.join(root, ev.filename);
  const timestamp = new Date().toISOString();
  let stat;

  try {
    stat = await fs.stat(filepath);

    if (stat.isFile() && filepath.endsWith(".txt")) {
      const file = await fs.open(filepath);
      const buffer = Buffer.allocUnsafe(contentLength);
      const { bytesRead } = await file.read(buffer);
      content = buffer.toString("utf-8", 0, Math.min(bytesRead, contentLength));
    }
  } catch (error) {
    console.error({ timestamp, error: String(error) });
    return;
  }

  console.log(
    JSON.stringify({
      timestamp,
      ctime: new Date(stat.ctime),
      size: stat.size,
      filename: ev.filename,
      type: ev.eventType,
      content,
    }),
  );
}

async function main(root) {
  const controller = new AbortController();
  const watcher = fs.watch(root, {
    recursive: true,
    persistent: true,
    signal: controller.signal,
  });

  process.on("SIGINT", () => {
    console.log("SIGINT");
    controller.abort();
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    console.log("SIGTERM");
    controller.abort();
    process.exit(0);
  });

  for await (let ev of watcher) {
    log(root, ev);
  }
}

main(path.join(__dirname, "..", "03"));
