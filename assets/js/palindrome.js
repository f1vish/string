function isPalindrome(str) {
  const lower = str.toLowerCase();
  const allowed = "абвгдеёжзийклмнопрстуфхцчшщъыьэюяіїєґ";
  let cleaned = "";

  for (let i = 0; i < lower.length; i++) {
    const char = lower[i];
    if (allowed.includes(char)) {
      cleaned += char;
    }
  }

  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

console.log(isPalindrome("я несу гусеня"));