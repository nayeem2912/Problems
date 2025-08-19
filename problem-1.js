function reverseString(letter) {
  let reverse = "";
  for (let i = letter.length - 1; i >= 0; i--) {
    reverse += letter[i];
  }
  return reverse;
}
console.log(reverseString("hello"));