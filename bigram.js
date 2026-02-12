class BigramMarkovMachine {
  constructor(text) {
    this.words = text.split(/[ \r\n]+/).filter(c => c !== "");
    this.makeChains();
  }

  makeChains() {
    this.chains = new Map();
    for (let i = 0; i < this.words.length - 1; i++) {
      let bigram = `${this.words[i]} ${this.words[i+1]}`;
      let next = this.words[i + 2] || null;
      if (!this.chains.has(bigram)) this.chains.set(bigram, []);
      this.chains.get(bigram).push(next);
    }
  }

  makeText(num = 100) {
    let keys = Array.from(this.chains.keys());
    let key = keys[Math.floor(Math.random() * keys.length)];
    let out = key.split(" ");
    while (out.length < num) {
      let possible = this.chains.get(key);
      let next = possible[Math.floor(Math.random() * possible.length)];
      if (!next) break;
      out.push(next);
      key = `${out[out.length-2]} ${out[out.length-1]}`;
    }
    return out.join(" ");
  }
}
module.exports = { BigramMarkovMachine };
