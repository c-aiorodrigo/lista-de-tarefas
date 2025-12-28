const inputElement = document.querySelector(".nova-tarefa-input");
const addTaskButton = document.querySelector(".nova-tarefa-button");
const taskContainer = document.querySelector(".tarefas");

const validateInput = () => {
  return inputElement.value.trim().length > 0;
};
const handleAddTask = () => {
  const inputIsValid = validateInput();
  if (!inputIsValid) {
    return inputElement.classList.add("error");
  }

  const taskItemContainer = document.createElement("div");
  taskItemContainer.classList.add("task-item");

  const taskItem = document.createElement("p");
  taskItem.innerText = inputElement.value;

  taskItem.addEventListener("click", () => handleClick(taskItem));

  const deleteIcon = document.createElement("i");
  deleteIcon.classList.add("fa-solid");
  deleteIcon.classList.add("fa-xmark");

  deleteIcon.addEventListener("click", () =>
    deleteClick(taskItemContainer, taskItem)
  );

  taskContainer.appendChild(taskItemContainer);
  taskItemContainer.appendChild(taskItem);
  taskItemContainer.appendChild(deleteIcon);

  inputElement.value = "";

  updateLocalStorage();
};

const handleClick = (taskItem) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskItem)) {
      task.firstChild.classList.toggle("completed");
    }
  }

  updateLocalStorage();
};

const deleteClick = (taskItemContainer, taskItem) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskItem)) {
      taskItemContainer.remove();
    }
  }

  updateLocalStorage();
};

const handleAddTaskChange = () => {
  const inputIsValid = validateInput();

  if (inputIsValid) {
    return inputElement.classList.remove("error");
  }
};
const updateLocalStorage = () => {
  const tasks = taskContainer.childNodes;

  const localStorageTasks = [...tasks].map((task) => {
    const content = task.firstChild;
    const isCompleted = content.classList.contains("completed");

    return { description: content.innerText, isCompleted };
  });

  localStorage.setItem("tasks", JSON.stringify(localStorageTasks));
};

const refreshTaskUsingLocalStorage = () => {
  const tasksFromLocalStorage = JSON.parse(localStorage.getItem("tasks"));
  for (const task of tasksFromLocalStorage) {
    const taskItemContainer = document.createElement("div");
    taskItemContainer.classList.add("task-item");

    const taskItem = document.createElement("p");
    taskItem.innerText = task.description;

    if (task.isCompleted) {
      taskItem.classList.add("completed");
    }

    taskItem.addEventListener("click", () => handleClick(taskItem));

    const deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fa-solid");
    deleteIcon.classList.add("fa-xmark");

    deleteIcon.addEventListener("click", () =>
      deleteClick(taskItemContainer, taskItem)
    );

    taskContainer.appendChild(taskItemContainer);
    taskItemContainer.appendChild(taskItem);
    taskItemContainer.appendChild(deleteIcon);
  }
};

refreshTaskUsingLocalStorage();

addTaskButton.addEventListener("click", () => handleAddTask());
inputElement.addEventListener("change", () => handleAddTaskChange());
