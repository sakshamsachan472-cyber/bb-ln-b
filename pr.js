// SELECT ELEMENTS

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");

const filterButtons = document.querySelectorAll("[data-filter]");

let currentFilter = "all";
 

// SAVE TASKS

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// UPDATE COUNTER

function updateCounter() {
  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = total - completed;

  totalTasks.textContent = `Total: ${total}`;
  completedTasks.textContent = `Completed: ${completed}`;
  pendingTasks.textContent = `Pending: ${pending}`;
}


// DISPLAY TASKS

function displayTasks() {
  taskList.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();

  const filteredTasks = tasks.filter(task => {

    const matchesSearch = task.text.toLowerCase().includes(searchText);

    const matchesFilter =
      currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  filteredTasks.forEach(task => {

    const li = document.createElement("li");

    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    // COMPLETE TASK

    li.addEventListener("click", () => {

      task.completed = !task.completed;

      saveTasks();
      displayTasks();

    });


    // DELETE BUTTON

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", event => {

      event.stopPropagation();

      tasks = tasks.filter(item => item.id !== task.id);

      saveTasks();
      displayTasks();

    });


    // EDIT BUTTON

    const editBtn = document.createElement("button");

    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", event => {

      event.stopPropagation();

      const newText = prompt("Edit your task:", task.text);

      if (newText === null) return;

      if (newText.trim() === "") return;

      task.text = newText.trim();

      saveTasks();
      displayTasks();

    });


    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

  });

  updateCounter();
}


// ADD TASK

function addTask() {

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();

  taskInput.value = "";

  displayTasks();
}


// ADD BUTTON EVENT

addBtn.addEventListener("click", addTask);


// ENTER KEY EVENT

taskInput.addEventListener("keydown", event => {

  if (event.key === "Enter") {
    addTask();
  }

});


// SEARCH TASKS

searchInput.addEventListener("input", () => {
  displayTasks();
});


// FILTER TASKS

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    displayTasks();

  });

});


// DARK MODE

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

  document.body.classList.add("dark");

  themeBtn.textContent = "Light Mode";

}

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {

    localStorage.setItem("theme", "dark");

    themeBtn.textContent = "Light Mode";

  } else {

    localStorage.setItem("theme", "light");

    themeBtn.textContent = "Dark Mode";

  }

});


// INITIAL DISPLAY

displayTasks();