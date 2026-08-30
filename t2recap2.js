"use strict";

const numbers = [];

numbers.push(Number(prompt("Enter a number1:")));
numbers.push(Number(prompt("Enter a number2:")));
numbers.push(Number(prompt("Enter a number3:")));
numbers.push(Number(prompt("Enter a number4:")));
numbers.push(Number(prompt("Enter a number5:")));

console.log("numbers:", numbers);

const searchNumber = Number(prompt("Enter a number to search:"));

if (numbers.includes(searchNumber)) {
  console.log(`The number ${searchNumber} is in the array.`);
} else {
  console.log(`The number ${searchNumber} is not in the array.`);
}
numbers.pop();

console.log("updated numbers:", numbers);

numbers.sort((a, b) => a - b);
console.log("sorted numbers:", numbers);
