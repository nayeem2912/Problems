function sumArray(number) {
  let sum = 0;
  for (let i = 0; i < number.length; i++) {
    sum += number[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));