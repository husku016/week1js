"use strict";

const numbers = [3, 2, 7, 9, 6];

function sortArray(numbers, order) {
  if (order === "desc") {
    return [...numbers].sort((a, b) => b - a);
  }
  if (order === "asc") {
    return [...numbers].sort((a, b) => a - b);
  }
}

console.log(sortArray(numbers, "desc"));
console.log(sortArray(numbers, "asc"));
console.log(numbers);
