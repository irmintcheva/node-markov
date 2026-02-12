const fs = require("fs"), axios = require("axios"), process = require("process");
const { BigramMarkovMachine } = require("./bigram");

async function main() {
  let [type, path] = process.argv.slice(2);
  let text;
  try {
    if (type === "url") text = (await axios.get(path)).data;
    else text = fs.readFileSync(path, "utf8");
    console.log(new BigramMarkovMachine(text).makeText());
  } catch (err) {
    console.error("Error reading source:", err.message);
    process.exit(1);
  }
}
main();
