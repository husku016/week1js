"use strict";

const numbers = [3, 2, 7, 9, 6];

function sortArray(numbers) {
  return [...numbers].sort((a, b) => a - b);
}

console.log(sortArray(numbers));
console.log(numbers);
