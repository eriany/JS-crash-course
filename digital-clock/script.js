// Task 07 — Digital clock
// Updates a DOM element once a second in HH:MM:SS form.
'use strict';

const clock = document.getElementById('clock');

/**
 * Pad a number to two digits so 9 renders as "09".
 * @param {number} value
 * @returns {string}
 */
function pad(value) {
  return String(value).padStart(2, '0');
}

function renderClock() {
  const now = new Date();
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  clock.textContent = hours + ':' + minutes + ':' + seconds;
}

// Draw once immediately, otherwise the placeholder would sit there for a
// full second before the first interval tick.
renderClock();

setInterval(renderClock, 1000);
