"use strict";

const celsius = parseFloat(prompt("Enter the temperature in Celsius:"));
const fahrenheit = (celsius * 9) / 5 + 32;

const kelvin = celsius + 273.15;

document.querySelector("#target").innerText =
  `Temperature in Fahrenheit: ${fahrenheit.toFixed(2)}°F\nTemperature in Kelvin: ${kelvin.toFixed(2)}K`;
