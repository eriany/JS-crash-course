// Task 03 — Palindrome checker
// Normalises a string, then checks whether it reads the same both ways.
// Run with: node palindrome-checker.js

/**
 * Check whether a string is a palindrome.
 *
 * Normalisation happens in two steps before comparing:
 *   1. lowercase the string, so "Level" counts as a palindrome
 *   2. strip anything that is not a letter, so punctuation, spaces and
 *      digits do not break an otherwise valid palindrome
 *
 * @param {string} str the word or phrase to test
 * @returns {boolean} true if it reads the same backward and forward
 */
function isPalindrome(str) {
  if (typeof str !== 'string') {
    return false;
  }

  const cleaned = str.toLowerCase().replace(/[^a-z]/g, '');

  // An empty string has nothing to compare, so treat it as not a palindrome
  // rather than trivially true.
  if (cleaned.length === 0) {
    return false;
  }

  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

const samples = [
  'racecar',
  'Level',
  'A man, a plan, a canal: Panama',
  'Was it a car or a cat I saw?',
  'No lemon, no melon',
  'hello',
  'JavaScript',
  'almostomsla',
  '',
];

for (const sample of samples) {
  const label = sample === '' ? '(empty string)' : `"${sample}"`;
  console.log(`${label} -> ${isPalindrome(sample)}`);
}

module.exports = { isPalindrome };
