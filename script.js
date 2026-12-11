const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement('li');
  const title = document.createElement('span');
  title.textContent = text;
  title.addEventListener('click', () => item.classList.toggle('done'));

  const remove = document.createElement('button');
  remove.className = 'delete';
  remove.textContent = 'Удалить';
  remove.addEventListener('click', () => item.remove());

  item.append(title, remove);
  list.append(item);
  form.reset();
  input.focus();
});
