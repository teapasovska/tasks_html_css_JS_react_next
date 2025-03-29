let arrOfTasks;

if (localStorage.getItem("tasks")) {
  arrOfTasks = JSON.parse(localStorage.getItem("tasks"));
} else {
  arrOfTasks = [];
}

function saveTasksToStorage() {
  localStorage.setItem("tasks", JSON.stringify(arrOfTasks));
}
const currentDate = document.getElementById("currentDate");
const taskDescription = document.getElementById("taskDescription");
const taskTime = document.getElementById("taskTime");
const taskDate = document.getElementById("taskDate");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

const now = new Date();

const dayOfWeeks = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const arrOfMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formattedDate = `Today is ${dayOfWeeks[now.getDay()]} ${
  arrOfMonths[now.getMonth()]
} ${now.getDate()} ${now.getFullYear()}`;
currentDate.textContent = formattedDate;

class Task {
  constructor(description, time, date) {
    this.description = description;
    this.time = time;
    this.date = date;
  }
}

// const arrOfTasks = [];

function handleAddTask() {
  const desc = taskDescription.value.trim();
  const time = taskTime.value;
  const date = taskDate.value;

  if (!desc || !time || !date) {
    alert("Please fill in all the fields: description, time, and date.");
    return;
  }

  const task = new Task(desc, time, date);
  arrOfTasks.push(task);
  saveTasksToStorage();

  const li = document.createElement("li");
  li.classList.add("list-group-item");
  li.textContent = `${task.date} at ${task.time}: ${task.description}`;

  const taskDateObj = new Date(task.date);
  const todayDateObj = new Date();

  if (
    taskDateObj.getFullYear() === todayDateObj.getFullYear() &&
    taskDateObj.getMonth() === todayDateObj.getMonth() &&
    taskDateObj.getDate() === todayDateObj.getDate()
  ) {
    li.classList.add("highlight-current-date");
  }

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.classList.add(
    "btn",
    "btn-danger",
    "btn-sm",
    "float-right",
    "ml-2"
  );
  li.appendChild(removeButton);

  removeButton.addEventListener("click", () => {
    li.remove();
    const index = arrOfTasks.indexOf(task);
    arrOfTasks.splice(index, 1);
    saveTasksToStorage();
  });

  taskList.appendChild(li);

  taskDescription.value = "";
  taskTime.value = "";
  taskDate.value = "";
}

addTaskButton.addEventListener("click", handleAddTask);

function loadTasksFromStorage() {
  arrOfTasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = `${task.date} at ${task.time}: ${task.description}`;

    const taskDateObj = new Date(task.date);
    const todayDateObj = new Date();

    if (
      taskDateObj.getFullYear() === todayDateObj.getFullYear() &&
      taskDateObj.getMonth() === todayDateObj.getMonth() &&
      taskDateObj.getDate() === todayDateObj.getDate()
    ) {
      li.classList.add("highlight-current-date");
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.classList.add(
      "btn",
      "btn-danger",
      "btn-sm",
      "float-right",
      "ml-2"
    );
    li.appendChild(removeButton);

    removeButton.addEventListener("click", () => {
      li.remove();
      const index = arrOfTasks.indexOf(task);
      arrOfTasks.splice(index, 1);
      saveTasksToStorage();
    });

    taskList.appendChild(li);
  });
}

window.addEventListener("load", loadTasksFromStorage);
