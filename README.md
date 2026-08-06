# JS Crash Course

A set of ten small JavaScript exercises covering core language fundamentals and
browser DOM manipulation. Each task lives on its own branch off `main`. This
branch holds nothing but this README.

## How the repo is organised

- **Tasks 1–3** are plain Node scripts. A single `.js` file at the repo root,
  run with `node <filename>`.
- **Tasks 4–10** are browser pages. Each lives in its own folder containing
  exactly two files: `index.html` (styles inline in a `<style>` tag) and
  `script.js` (linked with `<script src="script.js">`). Open the `index.html`
  in a browser to run it.

## Task index

| # | Branch | Task | Run it with |
|---|--------|------|-------------|
| 01 | `task-01-temperature-converter` | Celsius ↔ Fahrenheit conversion functions | `node temperature-converter.js` |
| 02 | `task-02-fizzbuzz` | FizzBuzz for 1–50 | `node fizzbuzz.js` |
| 03 | `task-03-palindrome-checker` | `isPalindrome(str)` with normalisation | `node palindrome-checker.js` |
| 04 | `task-04-number-counter` | Counter with increment / decrement / reset and colour-coded display | open `number-counter/index.html` |
| 05 | `task-05-color-changer` | One button that cycles a fixed palette, then switches to random RGB | open `color-changer/index.html` |
| 06 | `task-06-character-counter` | Live character and word counts for a textarea | open `character-counter/index.html` |
| 07 | `task-07-digital-clock` | `HH:MM:SS` clock updated on a 1000 ms interval | open `digital-clock/index.html` |
| 08 | `task-08-todo-list` | Add tasks, toggle completed, delete | open `todo-list/index.html` |
| 09 | `task-09-form-validation` | Registration form with per-field validation messages | open `form-validation/index.html` |
| 10 | `task-10-quote-generator` | Random quote from a hardcoded array | open `quote-generator/index.html` |
| 10b | `task-10-quote-generator-api` | Same page, quotes fetched live from an API | open `quote-generator/index.html` |

## Branches

Every task branch is cut from `main` and contains only that task's files, so
each one can be reviewed in isolation.

The one exception is `task-10-quote-generator-api`, which is cut from
`task-10-quote-generator` rather than from `main`. It replaces the hardcoded
quote array with a live `fetch` to `https://dummyjson.com/quotes/random`,
adding loading and error handling. Diffing the two branches shows the change
from static data to a network request.

```bash
git branch -a                  # list every task branch
git switch task-04-number-counter
git diff task-10-quote-generator task-10-quote-generator-api
```

## Browsing the code

Nothing here needs installing or building. There are no dependencies and no
package manager involved — Node runs tasks 1–3 directly, and tasks 4–10 are
static pages that run by opening the HTML file.
