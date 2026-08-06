// Task 05 — Background colour changer
// A single button whose behaviour evolves: it walks a fixed palette first,
// then switches over to generating random RGB values.
'use strict';

const changeButton = document.getElementById('change-color');
const swatch = document.getElementById('swatch');
const readout = document.getElementById('current-color');
const modeLabel = document.getElementById('mode');

// The hardcoded stage. Once these are exhausted the button changes behaviour.
const PALETTE = [
  '#f4a259',
  '#5b8e7d',
  '#bc4b51',
  '#8cb369',
  '#3d5a80',
  '#e8c547',
];

let clickCount = 0;

/**
 * Build a random colour in the form "rgb(r, g, b)".
 * @returns {string}
 */
function randomRgb() {
  const channel = function () {
    return Math.floor(Math.random() * 256);
  };
  return 'rgb(' + channel() + ', ' + channel() + ', ' + channel() + ')';
}

changeButton.addEventListener('click', function () {
  clickCount += 1;

  let color;
  let stage;

  if (clickCount <= PALETTE.length) {
    // Stage one: step through the array in order.
    color = PALETTE[clickCount - 1];
    stage = 'palette stage \u00b7 ' + clickCount + ' of ' + PALETTE.length;
  } else {
    // Stage two: the palette is used up, so generate colours instead.
    color = randomRgb();
    stage = 'random RGB stage';
  }

  document.body.style.backgroundColor = color;
  swatch.style.backgroundColor = color;
  readout.textContent = color;
  modeLabel.textContent = 'Click ' + clickCount + ' \u00b7 ' + stage;
});
