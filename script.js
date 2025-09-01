const todoForm = document.querySelector('#todo-form');
const container = document.querySelector('#container');

// Função para carregar as tarefas do Local Storage
const loadTasks = () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(taskData => {
        createTaskElement(taskData);
    });
};

// Função para salvar as tarefas no Local Storage
const saveTasks = () => {
    const tasks = [];
    document.querySelectorAll('.item-criado').forEach(li => {
        const taskName = li.querySelector('.task-name').textContent;
        const taskDeadline = li.querySelector('.task-deadline').textContent;
        const taskDescription = li.querySelector('.task-description').textContent;
        const isCompleted = li.classList.contains('completed');
        const priority = li.querySelector('.priority-select').value;

        tasks.push({ taskName, taskDeadline, taskDescription, isCompleted, priority });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

// Função para criar um novo elemento de tarefa
const createTaskElement = (data) => {
    const novoElemento = document.createElement('li');
    novoElemento.classList.add('item-criado');
    if (data.isCompleted) {
        novoElemento.classList.add('completed');
    }

    const itemContent = `
        <span class="task-name"><strong>Tarefa:</strong> ${data.taskName}</span><br>
        <span class="task-deadline"><strong>Prazo:</strong> ${data.taskDeadline || 'Não definido'}</span><br>
        <span class="task-description"><strong>Descrição:</strong> ${data.taskDescription || 'Nenhuma descrição'}</span>
    `;

    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = itemContent;
    novoElemento.appendChild(contentDiv);

    const prioritySelect = document.createElement('select');
    prioritySelect.classList.add('priority-select');
    
    const priorities = [
        { value: 'normal', text: 'Normal' },
        { value: 'media', text: 'Média' },
        { value: 'alta', text: 'Alta' }
    ];
    
    priorities.forEach(p => {
        const option = document.createElement('option');
        option.value = p.value;
        option.textContent = p.text;
        prioritySelect.appendChild(option);
    });
    
    prioritySelect.value = data.priority || 'normal';
    novoElemento.classList.add(`prioridade-${data.priority || 'normal'}`);

    prioritySelect.addEventListener('change', (e) => {
        const selectedPriority = e.target.value;
        novoElemento.classList.remove('prioridade-normal', 'prioridade-media', 'prioridade-alta');
        novoElemento.classList.add(`prioridade-${selectedPriority}`);
        saveTasks();
    });

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remover';
    removeButton.classList.add('remove-btn');
    removeButton.addEventListener('click', () => {
        novoElemento.remove();
        saveTasks();
    });

    const completeButton = document.createElement('button');
    completeButton.textContent = 'Concluir';
    completeButton.classList.add('complete-btn');
    completeButton.addEventListener('click', () => {
        novoElemento.classList.toggle('completed');
        saveTasks();
    });

    const buttonContainer = document.createElement('div');
    buttonContainer.classList.add('btn-container');
    buttonContainer.appendChild(prioritySelect);
    buttonContainer.appendChild(completeButton);
    buttonContainer.appendChild(removeButton);
    novoElemento.appendChild(buttonContainer);
    
    container.appendChild(novoElemento);
};

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskName = document.querySelector('#task-name').value;
    const taskDeadline = document.querySelector('#task-deadline').value;
    const taskDescription = document.querySelector('#task-description').value;

    const newTaskData = {
        taskName,
        taskDeadline,
        taskDescription,
        isCompleted: false,
        priority: 'normal'
    };
    
    createTaskElement(newTaskData);
    saveTasks();
    todoForm.reset();
});

loadTasks();