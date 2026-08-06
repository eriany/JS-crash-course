// Task 09 — Registration form validation
// Validates on submit, without letting the page reload.
'use strict';

const form = document.getElementById('registration-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const success = document.getElementById('success');

const MIN_PASSWORD_LENGTH = 8;

/** Attach an error message to a field and mark the input invalid. */
function setError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add('is-invalid');
}

/** Clear any error currently shown on a field. */
function clearError(input, errorElement) {
  errorElement.textContent = '';
  input.classList.remove('is-invalid');
}

function validate() {
  let valid = true;

  // Name — must not be empty.
  const name = nameInput.value.trim();
  if (name === '') {
    setError(nameInput, nameError, 'Enter your name.');
    valid = false;
  } else {
    clearError(nameInput, nameError);
  }

  // Email — must not be empty, and must contain both "@" and ".".
  const email = emailInput.value.trim();
  if (email === '') {
    setError(emailInput, emailError, 'Enter your email address.');
    valid = false;
  } else if (!email.includes('@') || !email.includes('.')) {
    setError(
      emailInput,
      emailError,
      'That email needs an @ and a period, like name@example.com.'
    );
    valid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Password — must not be empty, and must be long enough. Not trimmed,
  // because a space is a legitimate password character.
  const password = passwordInput.value;
  if (password === '') {
    setError(passwordInput, passwordError, 'Choose a password.');
    valid = false;
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    setError(
      passwordInput,
      passwordError,
      'Password must be at least ' +
        MIN_PASSWORD_LENGTH +
        ' characters. That one is ' +
        password.length +
        '.'
    );
    valid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  return valid;
}

form.addEventListener('submit', function (event) {
  // Stop the browser navigating away so the messages stay on screen.
  event.preventDefault();

  const valid = validate();
  success.textContent = valid ? 'Account created. All fields look good.' : '';
});
