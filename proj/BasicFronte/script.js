const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function createTodoItem(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.textContent = text;
    span.onclick = () => {
        li.classList.toggle('completed');
    };

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => {
        li.remove();
    };

    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    return li;
}

todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const value = todoInput.value.trim();
    if (value) {
        const todoItem = createTodoItem(value);
        todoList.appendChild(todoItem);
        todoInput.value = '';
    }
});
