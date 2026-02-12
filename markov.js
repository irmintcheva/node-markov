class MarkovMachine {
  constructor(text) {
    this.words = text.split(/[ \r\n]+/).filter(c => c !== "");
    this.makeChains();
  }

  makeChains() {
    this.chains = new Map();
    this.words.forEach((word, i) => {
      let next = this.words[i + 1] || null;
      if (!this.chains.has(word)) this.chains.set(word, []);
      this.chains.get(word).push(next);
    });
  }

  static pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  makeText(num = 100) {
    let keys = Array.from(this.chains.keys());
    let key = MarkovMachine.pick(keys), out = [];
    while (out.length < num && key !== null) {
      out.push(key);
      key = MarkovMachine.pick(this.chains.get(key));
    }
    return out.join(" ");
  }
}
module.exports = { MarkovMachine };
