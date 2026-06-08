BASE_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5"

const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const list = document.querySelector("#work-list");
const loadingEl = document.getElementById('loading');


function setLoading(state) {
  loadingEl.innerText = state ? 'Загрузка...' : '';
}

let tasks = [];

addBtn.addEventListener("click", addTodo);

function addTodo() {

    
  const text = input.value;

  if (!text) return;

  const newTodo = {
    id: Date.now(),
    completed: false,
    text,
  };

  tasks.push(newTodo);

  input.value = "";

  console.log(tasks);
  render();
}





function render() {
  list.innerHTML = "";


  tasks.forEach((item) => {
    const li = document.createElement("li");

    li.className = `todo-item ${item.completed ? "completed" : ""}`;

    const span = document.createElement("span");
    span.innerText = item.text;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.completed;
    checkbox.addEventListener("change", () => checkTodo(item, checkbox));

    const editBtn = document.createElement("button");
    editBtn.innerText = "Редактировать";
    editBtn.addEventListener("click", () => editTodo(li, item));

    const delBtn = document.createElement("button");
    delBtn.innerText = "Удалить";
    delBtn.addEventListener("click", () => delTodo(item));

    li.append(checkbox, span, editBtn, delBtn);
    list.append(li);
  });
}

function checkTodo(todo, checkbox) {
  todo.completed = checkbox.checked;
  render();
}

function editTodo(li, todo) {
  const input = document.createElement("input");
  input.className = "edit";
  input.value = todo.text;

  li.replaceChild(input, li.children[1]);
  input.focus();

  input.addEventListener("keydown", (e) => recordText(e, todo, input));
}

function recordText(e, todo, input) {
  if (e.key === "Enter") {
    todo.text = input.value.trim();
    render();
  }
  if (e.key === "Escape") {
    render();
  }
}

function delTodo(todo) {
  tasks = tasks.filter((el) => el.id !== todo.id);
  render();
}

async function fetchTasks() {
    try{
        setLoading(true)
        const res = await fetch(BASE_URL);
        const data = await res.json();

       tasks = data.map(serverTodo => ({
         id: serverTodo.id,
      completed: serverTodo.completed,
      text: serverTodo.title 
    }));
    render();
    }catch (error) {
    console.error("Ошибка при загрузке данных:", error);
    
  }
}

fetchTasks();
setLoading(false); 