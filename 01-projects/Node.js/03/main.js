const fs = require("node:fs/promises");
const fsync = require("node:fs");
const path = require("node:path");

async function main() {
  const dirpath = path.join(__dirname, "traverse");
  traverse(dirpath, console.log);

  for await (let ev of watchDirAsync(dirpath)) {
    console.log(ev);
  }
}
async function traverse(dirpath, cb) {
  if (!(await fs.stat(dirpath)).isDirectory()) return;

  for (let filename of await fs.readdir(dirpath)) {
    const fpath = path.join(dirpath, filename);
    if ((await fs.stat(fpath)).isDirectory()) {
      traverse(fpath, cb);
    } else {
      cb(fpath);
    }
  }
}

async function watchDirSync(dirpath) {
  return fsync.watch(
    dirpath,
    { recursive: true, persistent: true },
    (event, path) => {
      console.log(event, path);
    },
  );
}

function watchDirAsync(dirpath) {
  return fs.watch(
    dirpath,
    { recursive: true, persistent: true, signal: AbortSignal.timeout(60_000) },
    (event, path) => {
      console.log(event, path);
    },
  );
}

main();
