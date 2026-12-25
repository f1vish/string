const text = "abcde abcde abcde abcde";
const replacement = "!";

const result = text
  .split(" ")
  .map((word) => (word ? replacement + word.slice(1) : word))
  .join(" ");

console.log(result);
