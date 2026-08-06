// Task 04 — Number counter
// Three buttons drive a single number, and the number's colour reflects
// its sign.
'use strict';

const display = document.getElementById('count');
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');
const resetButton = document.getElementById('reset');

let count = 0;

/**
 * Write the current count into the DOM and colour it by sign.
 *
 * The colour lives in a class rather than an inline style, so the three
 * states are described in one place in the stylesheet:
 *   .is-positive -> green, .is-negative -> red, .is-zero -> black
 */
function render() {
  display.textContent = String(count);

  let state = 'is-zero';
  if (count > 0) {
    state = 'is-positive';
  } else if (count < 0) {
    state = 'is-negative';
  }

  display.className = 'counter ' + state;
}

incrementButton.addEventListener('click', function () {
  count += 1;
  render();
});

decrementButton.addEventListener('click', function () {
  count -= 1;
  render();
});

resetButton.addEventListener('click', function () {
  count = 0;
  render();
});

// Draw the starting state so the markup and the variable agree from load.
render();
