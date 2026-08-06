// Task 10 (API version) — Quote generator
// The hardcoded array is gone. Quotes now come from a live endpoint, which
// means there are two extra states to handle: loading and failure.
'use strict';

const quoteBox = document.getElementById('quote');
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteButton = document.getElementById('new-quote');

const ENDPOINT = 'https://dummyjson.com/quotes/random';

/**
 * Switch the display between its three states.
 * @param {"loading"|"error"|"ready"} state
 */
function setState(state) {
  quoteBox.className = 'quote';
  if (state === 'loading') {
    quoteBox.classList.add('is-loading');
  } else if (state === 'error') {
    quoteBox.classList.add('is-error');
  }
  quoteBox.setAttribute('aria-busy', state === 'loading' ? 'true' : 'false');

  // Disable the button mid-request so a rapid double click cannot fire two
  // overlapping requests.
  newQuoteButton.disabled = state === 'loading';
  newQuoteButton.textContent = state === 'loading' ? 'Loading\u2026' : 'New Quote';
}

async function loadQuote() {
  setState('loading');
  quoteText.textContent = 'Fetching a quote\u2026';
  quoteAuthor.textContent = '';

  try {
    const response = await fetch(ENDPOINT);

    // fetch only rejects on network failure, so a 404 or 500 still resolves.
    // The status has to be checked explicitly.
    if (!response.ok) {
      throw new Error('Server responded with ' + response.status);
    }

    const data = await response.json();

    // The API returns { id, quote, author } — note the field is "quote",
    // not "text" as it was in the hardcoded version.
    setState('ready');
    quoteText.textContent = data.quote;
    quoteAuthor.textContent = '\u2014 ' + data.author;
  } catch (error) {
    setState('error');
    quoteText.textContent =
      'Could not load a quote: ' + error.message + '. Check your connection and try again.';
    quoteAuthor.textContent = '';
  }
}

newQuoteButton.addEventListener('click', loadQuote);

// Fetch one on page load so the page is never empty.
loadQuote();
