// Task 02 — FizzBuzz
// Prints 1 through 50, substituting Fizz / Buzz / FizzBuzz.
// Run with: node fizzbuzz.js

/**
 * Work out what should be printed for a single number.
 *
 * The divisible-by-both case has to be tested first. If we checked `n % 3`
 * first, 15 would match that branch and print "Fizz", never reaching the
 * FizzBuzz case.
 *
 * @param {number} n
 * @returns {string} "Fizz", "Buzz", "FizzBuzz", or the number as a string
 */
function fizzBuzzValue(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return 'FizzBuzz';
  }
  if (n % 3 === 0) {
    return 'Fizz';
  }
  if (n % 5 === 0) {
    return 'Buzz';
  }
  return String(n);
}

const START = 1;
const END = 50;

for (let n = START; n <= END; n += 1) {
  console.log(fizzBuzzValue(n));
}

module.exports = { fizzBuzzValue };
