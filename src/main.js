import './style.css';
import { addTask, toggleTask } from './logic.js';

let tasks = [];
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

function render() {
  list.innerHTML = tasks.map(t => `
    <li class="${t.completed ? 'done' : ''}" data-id="${t.id}">
      ${t.title}
    </li>
  `).join('');
}

document.getElementById('addBtn').addEventListener('click', () => {
  try {
    tasks = addTask(tasks, input.value);
    input.value = '';
    render();
  } catch (e) {
    alert(e.message);
  }
});

list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    tasks = toggleTask(tasks, Number(e.target.dataset.id));
    render();
  }
});
