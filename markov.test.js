const { MarkovMachine } = require("./markov");

test("chains are built correctly", () => {
  let mm = new MarkovMachine("a b a c");
  expect(mm.chains.get("a")).toEqual(["b", "c"]);
  expect(mm.chains.get("c")).toEqual([null]);
});

test("returns a string", () => {
  let mm = new MarkovMachine("hello world");
  expect(typeof mm.makeText()).toBe("string");
});
