// **********************
// DOM ELEMENTS SELECTION
// **********************

// Input field for task
const taskInput = document.getElementById("task-input");

// Add Task button
const addTaskBtn = document.getElementById("add-task");

// List container for todos
const todosList = document.getElementById("todos-list");

// Element to show items left
const itemsLeft = document.getElementById("items-left");

// Button to clear completed tasks
const clearCompletedBtn = document.getElementById("clear-completed");

// Empty state message
const emptyState = document.querySelector(".empty-state");

// Date element
const dateElement = document.getElementById("date");

// Filter buttons (All, Active, Completed)
const filters = document.querySelectorAll(".filter");

// *********
// VARIABLES
// *********

// All tasks are stored here
let todos = [];

// Current filter (all / active / completed)
let currentFilter = "all";

// ***************
// EVENT LISTENERS
// ***************

// When "Add" button is clicked
addTaskBtn.addEventListener("click", () => {
  addTodo(taskInput.value);
});

// When user presses "Enter" key in input field
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo(taskInput.value);
});

// When "Clear Completed" button is clicked
clearCompletedBtn.addEventListener("click", clearCompleted);

// **************
// ADD A NEW TODO
// **************

function addTodo(text) {
  if (text.trim() === "") return; // prevent empty task

  const todo = {
    id: Date.now(), // unique ID based on current time
    text,
    completed: false, // default: task is not completed
  };

  todos.push(todo); // add to the list

  saveTodos(); // save to localStorage
  renderTodos(); // update UI
  taskInput.value = ""; // clear input field
}

// **************************
// SAVE TODOS TO LOCALSTORAGE
// **************************

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos)); // convert array to JSON and store
  updateItemsCount(); // update remaining items
  checkEmptyState(); // show/hide empty state
}

// ***********************
// UPDATE ITEMS LEFT COUNT
// ***********************

function updateItemsCount() {
  const uncompletedTodos = todos.filter((todo) => !todo.completed);
  itemsLeft.textContent = `${uncompletedTodos?.length} item${
    uncompletedTodos?.length !== 1 ? "s" : ""
  } left`;
}

// ***********************
// SHOW / HIDE EMPTY STATE
// ***********************

function checkEmptyState() {
  const filteredTodos = filterTodos(currentFilter);
  if (filteredTodos?.length === 0) emptyState.classList.remove("hidden");
  else emptyState.classList.add("hidden");
}

// *******************************
// FILTER TODOS BASED ON SELECTION
// *******************************

function filterTodos(filter) {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos; // all
  }
}

// **********************
// RENDER TODOS TO THE UI
// **********************

function renderTodos() {
  todosList.innerHTML = ""; // clear old list

  const filteredTodos = filterTodos(currentFilter); // get filtered list

  filteredTodos.forEach((todo) => {
    // Create <li> for each todo
    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");
    if (todo.completed) todoItem.classList.add("completed");

    // Checkbox setup
    const checkboxContainer = document.createElement("label");
    checkboxContainer.classList.add("checkbox-container");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("todo-checkbox");
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const checkmark = document.createElement("span");
    checkmark.classList.add("checkmark");

    checkboxContainer.appendChild(checkbox);
    checkboxContainer.appendChild(checkmark);

    // Task text
    const todoText = document.createElement("span");
    todoText.classList.add("todo-item-text");
    todoText.textContent = todo.text;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    // Append all to list item
    todoItem.appendChild(checkboxContainer);
    todoItem.appendChild(todoText);
    todoItem.appendChild(deleteBtn);

    // Add item to list
    todosList.appendChild(todoItem);
  });
}

// *********************
// CLEAR COMPLETED TODOS
// *********************

function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed); // remove completed ones
  saveTodos(); // update storage
  renderTodos(); // update UI
}

// ***************************
// TOGGLE TODO COMPLETED / NOT
// ***************************

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }

    return todo;
  });
  saveTodos(); // save updated status
  renderTodos(); // re-render
}

// ***********
// DELETE TODO
// ***********

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

// *************************************
// LOAD TODOS FROM LOCALSTORAGE ON START
// *************************************

function loadTodos() {
  const storedTodos = localStorage.getItem("todos");
  if (storedTodos) todos = JSON.parse(storedTodos); // convert JSON back to array
  renderTodos();
}

// ****************************
// FILTER BUTTONS FUNCTIONALITY
// ****************************

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    setActiveFilter(filter.getAttribute("data-filter"));
  });
});

// Highlight selected filter and render
function setActiveFilter(filter) {
  currentFilter = filter;

  // Update active class on buttons
  filters.forEach((item) => {
    if (item.getAttribute("data-filter") === filter) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  renderTodos();
}

// ****************
// SET TODAY’S DATE
// ****************

function setDate() {
  const options = { weekday: "long", month: "short", day: "numeric" };
  const today = new Date();
  dateElement.textContent = today.toLocaleDateString("en-US", options);
}

// ***********************
// INITIALIZE ON PAGE LOAD
// ***********************

window.addEventListener("DOMContentLoaded", () => {
  loadTodos(); // Load stored tasks
  updateItemsCount(); // Show items left
  setDate(); // Show today’s date
});
