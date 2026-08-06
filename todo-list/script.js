// Task 08 — To-do list
// Add items, toggle them complete, delete them.
'use strict';

const input = document.getElementById('task-input');
const addButton = document.getElementById('add-task');
const list = document.getElementById('task-list');
const hint = document.getElementById('hint');
const emptyMessage = document.getElementById('empty');

/** Show the "no tasks yet" line only when the list is actually empty. */
function updateEmptyState() {
  emptyMessage.style.display = list.children.length === 0 ? 'block' : 'none';
}

function addTask() {
  const text = input.value.trim();

  if (text === '') {
    hint.textContent = 'Type a task before adding it.';
    return;
  }

  hint.textContent = '';

  const item = document.createElement('li');
  item.className = 'task';

  const label = document.createElement('span');
  label.className = 'task__text';
  label.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'task__delete';
  deleteButton.textContent = 'Delete';

  // Clicking anywhere on the row toggles completion.
  item.addEventListener('click', function () {
    item.classList.toggle('completed');
  });

  deleteButton.addEventListener('click', function (event) {
    // Without this, the click would bubble up to the row's own handler and
    // toggle "completed" on the way out as the item is removed.
    event.stopPropagation();
    item.remove();
    updateEmptyState();
  });

  item.appendChild(label);
  item.appendChild(deleteButton);
  list.appendChild(item);

  input.value = '';
  input.focus();
  updateEmptyState();
}

addButton.addEventListener('click', addTask);

// Enter in the text box should add the task too.
input.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
});

updateEmptyState();
