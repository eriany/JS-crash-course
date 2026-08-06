// Task 06 — Live character and word counter
'use strict';

const input = document.getElementById('input');
const charOutput = document.getElementById('char-count');
const wordOutput = document.getElementById('word-count');

/**
 * Count words in a string.
 *
 * Trimming first is what stops "hello   " from reporting two words: without
 * it, splitting on whitespace leaves an empty string at the end. Splitting on
 * /\s+/ also collapses runs of spaces, tabs and newlines into one separator.
 *
 * @param {string} text
 * @returns {number}
 */
function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === '') {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

function update() {
  const text = input.value;

  // Characters are counted raw, including spaces, because that is what a
  // character limit would actually measure.
  charOutput.textContent = 'Character Count: ' + text.length;
  wordOutput.textContent = 'Word Count: ' + countWords(text);
}

// "input" fires for typing, pasting, cutting and undo — "keyup" would miss
// several of those.
input.addEventListener('input', update);

update();
