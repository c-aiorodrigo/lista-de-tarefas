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
};

const handleClick = (taskItem) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskItem)) {
      task.firstChild.classList.toggle("completed");
    }
  }
};

const deleteClick = (taskItemContainer, taskItem) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    if (task.firstChild.isSameNode(taskItem)) {
      taskItemContainer.remove();
    }
  }
};

const handleAddTaskChange = () => {
  const inputIsValid = validateInput();

  if (inputIsValid) {
    return inputElement.classList.remove("error");
  }
};
addTaskButton.addEventListener("click", () => handleAddTask());
inputElement.addEventListener("change", () => handleAddTaskChange());
