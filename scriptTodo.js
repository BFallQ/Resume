const input = document.getElementById('taskInput');
const button = document.getElementById('addTask');
const list = document.getElementById('taskList');

button.addEventListener('click', () => {
    const taskText = input.value.trim();
    if (taskText) {
        const li = document.createElement('li');
        li.textContent = taskText;
        list.appendChild(li);

        li.addEventListener('click', function () {
            this.remove();
        });

        input.value = '';

    }
});
