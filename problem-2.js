function countVowels(vowel) {
  let count = 0;
  for (let i = 0; i < vowel.length; i++) {
    if ("aeiou".includes(vowel[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("programming"));