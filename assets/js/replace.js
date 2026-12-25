const text = "abcde abcde abcde abcde";
const replacement = "!";
const words = text.split(" ");

let result = "";

for (let i = 0; i < words.length; i++) {
  const word = words[i];
  const updatedWord = word ? replacement + word.slice(1) : word;

  result += i === 0 ? updatedWord : " " + updatedWord;
}

console.log(result);