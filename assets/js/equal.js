function isEqual(first, second) {
  return first.toLowerCase() === second.toLowerCase();
}

console.log(isEqual("pApA", "papa"));
console.log(isEqual("qwerty", "QWErty"));
console.log(isEqual("aaa", "EEE"));