const themeToggle = document.getElementById("themeToggle");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// 1. Toggle dark/light mode class on <body>
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Toggle Light Mode" : "Toggle Dark Mode";
});

// 2. Dynamically create and append new task items
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="task-text" style="cursor:pointer;">${text}</span>
    <button class="delete-btn">Delete</button>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
});

// 3. Event delegation for toggling completion and deleting tasks
taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("task-text")) {
    e.target.classList.toggle("done");
  }
  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
  }
});