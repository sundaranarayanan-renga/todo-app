const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

function loadTodos() {
  const storedTodos = localStorage.getItem("todos");

  if (!storedTodos) {
    return [];
  }

  try {
    const parsed = JSON.parse(storedTodos);
    return parsed.map((todo) =>
      typeof todo === "string"
        ? { text: todo, completed: false }
        : { text: todo.text || "", completed: Boolean(todo.completed) }
    );
  } catch (error) {
    return [];
  }
}

let todos = loadTodos();

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

function renderTodos() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "No tasks yet. Add one above.";
    emptyMessage.style.color = "#6b7280";
    list.appendChild(emptyMessage);
    return;
  }

  todos.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = "todo-item";

    const content = document.createElement("label");
    content.className = "todo-content";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todos[index].completed = checkbox.checked;
      saveAndRender();
    });

    const text = document.createElement("span");
    text.textContent = todo.text;
    if (todo.completed) {
      text.classList.add("completed");
    }

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      todos.splice(index, 1);
      saveAndRender();
    });

    content.appendChild(checkbox);
    content.appendChild(text);
    item.appendChild(content);
    item.appendChild(deleteButton);
    list.appendChild(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const task = input.value.trim();
  if (!task) {
    return;
  }

  todos.push({ text: task, completed: false });
  input.value = "";
  saveAndRender();
});

renderTodos();
