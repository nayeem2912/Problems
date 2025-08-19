function findMax(number) {
  let maxNumber = number[0];
  for (let i = 1; i < number.length; i++) {
    if (number[i] > maxNumber) {
      maxNumber = number[i];
    }
  }
  return maxNumber;
}
console.log(findMax([5, 1, 9, 3]));