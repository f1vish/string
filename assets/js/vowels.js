function countVowels(str) {
  const vowels = "aeiouyаеєиіїоуюя";
  const lowerStr = str.toLowerCase();
  let count = 0;

  for (let i = 0; i < lowerStr.length; i++) {
    for (let j = 0; j < vowels.length; j++) {
      if (lowerStr[i] === vowels[j]) {
        count++;
        break;
      }
    }
  }

  return count;
}

console.log(countVowels("привіт"));