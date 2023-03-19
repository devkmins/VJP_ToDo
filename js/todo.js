const toDoList = document.querySelector(".todo__list");
const submitForm = document.getElementById("submit");
const text = document.getElementById("text");

const TODO_KEY = "To-Do";

let toDos = [];

function handleSubmit(event) {
  event.preventDefault();

  const newToDo = text.value;
  text.value = "";

  const toDoObject = {
    id: Date.now(),
    data: newToDo,
  };
  if (toDos.length < 10) {
    toDos.push(toDoObject);
    handleSet(toDoObject);
    handleSave();
  } else {
    toDoList.lastChild.classList.add("last-child");
    setTimeout(() => toDoList.lastChild.classList.remove("last-child"), 3000);
  }
}

function handleSave() {
  localStorage.setItem(TODO_KEY, JSON.stringify(toDos));
}

function handleSet(toDos) {
  const div = document.createElement("div");
  div.id = toDos.id;
  const span = document.createElement("span");
  const btn = document.createElement("button");
  span.innerText = toDos.data;
  btn.addEventListener("click", handleDelete);

  div.appendChild(btn);
  div.appendChild(span);
  toDoList.appendChild(div);
}

function handleDelete(event) {
  const parent = event.target.parentElement;
  parent.remove();
  toDos = toDos.filter((toDo) => toDo.id !== parseInt(parent.id));
  handleSave();
}

submitForm.addEventListener("submit", handleSubmit);

const savedToDos = localStorage.getItem(TODO_KEY);

if (savedToDos) {
  const parsedToDo = JSON.parse(savedToDos);
  toDos = parsedToDo;
  parsedToDo.forEach(handleSet);
}
