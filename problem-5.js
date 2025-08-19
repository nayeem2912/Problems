function removeDuplicates(number) {
  let unique = [];
  for (let i = 0; i < number.length; i++) {
    if (!unique.includes(number[i])) {
      unique.push(number[i]);
    }
  }
  return unique;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));