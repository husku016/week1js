"use strict";

const score = Number(prompt("Enter your score (0-100):"));
let grade;

if (score >= 88 && score <= 100) {
  grade = "5";
}
if (score >= 76 && score < 88) {
  grade = "4";
}
if (score >= 64 && score < 76) {
  grade = "3";
}
if (score >= 52 && score < 64) {
  grade = "2";
}
if (score >= 40 && score < 52) {
  grade = "1";
}
if (score >= 0 && score < 40) {
  grade = "0";
}
if (score < 0 || score > 100) {
  grade = "Invalid score";
}

document.querySelector("#target").innerText = `Your grade is: ${grade}`;
