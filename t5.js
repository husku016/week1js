"use strict";
const num = Number(prompt("Enter a positive number:"));

let sum = 0;
for (let i = 1; i <= num; i++) {
  sum = sum + i;
}

document.querySelector("#target").innerText =
  `The sum of numbers from 1 to ${num} is: ${sum}`;
