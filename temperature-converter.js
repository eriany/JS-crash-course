// Task 01 — Temperature converter
// Two conversion functions plus formatted console output.
// Run with: node temperature-converter.js

/**
 * Convert Celsius to Fahrenheit.
 * Formula: F = C * 9/5 + 32
 * @param {number} c temperature in degrees Celsius
 * @returns {number} temperature in degrees Fahrenheit
 */
function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

/**
 * Convert Fahrenheit to Celsius.
 * Formula: C = (F - 32) * 5/9
 * @param {number} f temperature in degrees Fahrenheit
 * @returns {number} temperature in degrees Celsius
 */
function fahrenheitToCelsius(f) {
  return ((f - 32) * 5) / 9;
}

/**
 * Trim floating point noise so 77.00000000000001 prints as 77.
 * Keeps up to two decimals, drops trailing zeros.
 * @param {number} n
 * @returns {string}
 */
function tidy(n) {
  return Number(n.toFixed(2)).toString();
}

const celsiusValues = [-40, 0, 25, 37, 100];
const fahrenheitValues = [-40, 32, 68, 98.6, 212];

console.log('Celsius to Fahrenheit');
for (const c of celsiusValues) {
  console.log(`${tidy(c)}\u00B0C is ${tidy(celsiusToFahrenheit(c))}\u00B0F`);
}

console.log('');
console.log('Fahrenheit to Celsius');
for (const f of fahrenheitValues) {
  console.log(`${tidy(f)}\u00B0F is ${tidy(fahrenheitToCelsius(f))}\u00B0C`);
}

// -40 is the one temperature where both scales agree — a useful sanity check.
console.log('');
console.log(
  `Round trip check: 25\u00B0C -> ${tidy(celsiusToFahrenheit(25))}\u00B0F -> ` +
    `${tidy(fahrenheitToCelsius(celsiusToFahrenheit(25)))}\u00B0C`
);

module.exports = { celsiusToFahrenheit, fahrenheitToCelsius };
