// Task 10 — Quote generator
// Quotes come from a hardcoded array of objects.
'use strict';

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteButton = document.getElementById('new-quote');

const quotes = [
  {
    text: 'Programs must be written for people to read, and only incidentally for machines to execute.',
    author: 'Harold Abelson',
  },
  {
    text: 'The most important property of a program is whether it accomplishes the intention of its user.',
    author: 'C.A.R. Hoare',
  },
  {
    text: 'Simplicity is prerequisite for reliability.',
    author: 'Edsger W. Dijkstra',
  },
  {
    text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    author: 'Martin Fowler',
  },
  {
    text: 'Premature optimization is the root of all evil.',
    author: 'Donald Knuth',
  },
  {
    text: 'Talk is cheap. Show me the code.',
    author: 'Linus Torvalds',
  },
  {
    text: 'Deleted code is debugged code.',
    author: 'Jeff Sickel',
  },
];

let lastIndex = -1;

/**
 * Pick a random index, avoiding an immediate repeat so the button always
 * appears to do something.
 * @returns {number}
 */
function pickIndex() {
  if (quotes.length === 1) {
    return 0;
  }

  let index = lastIndex;
  while (index === lastIndex) {
    index = Math.floor(Math.random() * quotes.length);
  }
  return index;
}

function showQuote() {
  const index = pickIndex();
  lastIndex = index;

  const quote = quotes[index];
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = '\u2014 ' + quote.author;
}

newQuoteButton.addEventListener('click', showQuote);

// Start with a quote already on screen.
showQuote();
