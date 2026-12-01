// Ramya G - beginner-friendly To-Do List
// tasks is the main array that stores all task objects.
const STORAGE_KEY = "ramya-taskflow-tasks";
let tasks = loadTasks();
let currentFilter = "all";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#remaining-count");
const message = document.querySelector("#form-message");
const clearButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll(".filter");

// Load saved tasks safely when the page opens.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

// Save the current tasks array in the browser.
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Draw the visible task list from the tasks array.
function renderTasks() {
  list.replaceChildren();

  const visibleTasks = tasks.filter(function(task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach(function(task) {
    const item = document.createElement("li");
    item.className = task.done ? "task-item done" : "task-item";
    item.dataset.id = String(task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark " + task.text + " as complete");

    const text = document.createElement("span");
    text.className = "task-text";
    // textContent displays user input safely; do not use innerHTML here.
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + task.text);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  const remaining = tasks.filter(function(task) { return !task.done; }).length;
  count.textContent = String(remaining);
  emptyState.hidden = visibleTasks.length > 0;
}

// Add a task when the form is submitted.
form.addEventListener("submit", function(event) {
  event.preventDefault();
  const taskText = input.value.trim();

  if (taskText === "") {
    message.textContent = "Please type a task before adding it.";
    input.focus();
    return;
  }

  tasks.push({
    id: Date.now() + Math.random(),
    text: taskText,
    done: false
  });

  input.value = "";
  message.textContent = "";
  saveTasks();
  renderTasks();
  input.focus();
});

// Handle checkbox changes and delete clicks from the list.
list.addEventListener("click", function(event) {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const taskId = Number(item.dataset.id);

  if (event.target.matches(".task-check")) {
    tasks = tasks.map(function(task) {
      return task.id === taskId ? {...task, done: event.target.checked} : task;
    });
  } else if (event.target.matches("[data-action='delete']")) {
    tasks = tasks.filter(function(task) { return task.id !== taskId; });
  } else {
    return;
  }

  saveTasks();
  renderTasks();
});

// Switch between All, Active and Done.
filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(function(otherButton) {
      const selected = otherButton === button;
      otherButton.classList.toggle("active", selected);
      otherButton.setAttribute("aria-pressed", String(selected));
    });
    renderTasks();
  });
});

// Remove all completed tasks.
clearButton.addEventListener("click", function() {
  tasks = tasks.filter(function(task) { return !task.done; });
  saveTasks();
  renderTasks();
});

// Show saved tasks as soon as the page loads.
renderTasks();
