function findEven(number) {
  let evens = [];
  for (let i = 0; i < number.length; i++) {
    if (number[i] % 2 === 0) {
      evens.push(number[i]);
    }
  }
  return evens;
}
console.log(findEven([1, 2, 3, 4, 5, 6]));