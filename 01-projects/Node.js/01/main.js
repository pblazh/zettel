const fs = require("node:fs").promises;
const path = require("node:path");

async function main() {
  const filename = "output.csv";
  const filepath = path.join(__dirname, filename);

  const csv = [
    ["first name", "last name", "age"],
    ["John", "Dow", 33],
    ["Jane", "Dow", 90],
  ];

  try {
    for (let line of csv) {
      await fs.writeFile(filepath, `${line.join(",")}\n`, { flag: "a" });
    }
  } catch (error) {
    console.error(error);
  }

  try {
    console.log(await fs.stat(filepath));
    const content = await fs.readFile(filepath);
    console.log(content.toString());
  } catch (error) {
    console.error(error);
  }

  try {
    fs.rename(filepath, filepath + ".bak");
  } catch (error) {
    console.error(error);
  }

  try {
    // Won't work on directories but fs.rm will
    fs.unlink(filepath + ".bak");
  } catch (error) {
    console.error(error);
  }
}

main();
