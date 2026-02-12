const fs = require("fs");
const axios = require("axios");
const process = require("process");
const { MarkovMachine } = require("./markov");

/** Use MarkovMachine to generate and print text */
function generate(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}

/** Main function to read data from file or URL */
async function main() {
  let [method, path] = process.argv.slice(2);

  try {
    if (method === "file") {
      let content = fs.readFileSync(path, "utf8");
      generate(content);
    } 
    else if (method === "url") {
      let res = await axios.get(path);
      generate(res.data);
    } 
    else {
      console.error("Unknown method. Use 'file' or 'url'.");
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
